import { expect, setConsent, test } from "./fixtures";

test.beforeEach(async ({ page }) => setConsent(page, "denied"));

/** Running text (not HUD chips or kickers) set below this size is too small to read on a phone. */
const MIN_RUNNING_TEXT_PX = 12;
const CARD_COPY_PX = 15;
/** Headless Chrome only has software WebGL, so it gets the still image: the "static" tier. */
const MAX_STATIC_HOME_SCREENS_DESKTOP = 12;
const MIN_3D_HOME_SCREENS_DESKTOP = 17;

test("no running text on the home page is set below 12 px, and card copy is 15 px", async ({ page }) => {
  await page.goto("./");
  const tooSmall = await page.evaluate((min) => {
    const isChrome = (el: Element) => el.closest(".hud-label, .kicker, .sr-only, [aria-hidden=true]") !== null;
    return [...document.querySelectorAll("main *")]
      .filter((el) => !isChrome(el) && [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim().length > 12))
      .filter((el) => parseFloat(getComputedStyle(el).fontSize) < min)
      .map((el) => `${getComputedStyle(el).fontSize} ${(el.textContent ?? "").trim().slice(0, 40)}`);
  }, MIN_RUNNING_TEXT_PX);
  expect(tooSmall).toEqual([]);
  const cardCopy = await page.locator("main .card-copy").evaluateAll((els) => [...new Set(els.map((el) => parseFloat(getComputedStyle(el).fontSize)))]);
  expect(cardCopy).toEqual([CARD_COPY_PX]);
});

test("without live 3D the home page drops the camera's scroll room @desktop-only", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("data-world-tier", "static");
  const screens = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight);
  expect(screens).toBeLessThan(MAX_STATIC_HOME_SCREENS_DESKTOP);
  // The hero still owns the whole first screen.
  const hero = await page.locator('section[data-station="hero"]').boundingBox();
  expect(hero!.height).toBeGreaterThanOrEqual(900);
});

test("without live 3D a long panel stays fully opaque while its lower half is being read", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("data-world-tier", "static");
  const panel = page.locator('section[data-station="pains"] .station-panel');
  // Put the panel's top just under the HUD, the way a reader scrolls to its last items.
  await panel.evaluate((el) => window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 120, behavior: "instant" }));
  await page.waitForTimeout(300);
  await panel.evaluate((el) => window.scrollBy({ top: Math.min((el as HTMLElement).offsetHeight * 0.4, 260), behavior: "instant" }));
  await page.waitForTimeout(300);
  expect(await panel.evaluate((el) => parseFloat(getComputedStyle(el).opacity))).toBeGreaterThan(0.98);
});

test("with live 3D the camera keeps its scroll room between sections @desktop-only", async ({ page }) => {
  test.setTimeout(90_000);
  await page.addInitScript(() => Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 8 }));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./?3d=on");
  await expect(page.locator("html")).toHaveAttribute("data-world-tier", "high");
  const screens = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight);
  expect(screens).toBeGreaterThan(MIN_3D_HOME_SCREENS_DESKTOP);
});

test("phones: the HUD sits on an opaque band, so scrolled text doesn't show through between its chips", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone layout only");
  await page.goto("diagnostic/");
  const alphaAt = await page.evaluate(() => {
    const bg = getComputedStyle(document.querySelector("header.hud-top")!).backgroundImage;
    // Alphas of the gradient stops, in order: the band behind the chips is the first two.
    return [...bg.matchAll(/rgba?\([^)]*?\/?\s*([\d.]+)\)/g)].map((m) => parseFloat(m[1]));
  });
  expect(alphaAt[0]).toBeGreaterThanOrEqual(0.97);
  expect(alphaAt[1]).toBeGreaterThanOrEqual(0.95);
});
