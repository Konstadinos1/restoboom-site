import { expect, scrollThrough, setConsent, test } from "./fixtures";

test.beforeEach(async ({ page }) => setConsent(page, "denied"));

/** Running text set below this size is too small to read on a phone. */
const MIN_RUNNING_TEXT_PX = 12;
const BODY_TEXT_PX = 17;
const MIN_TAP_TARGET_PX = 44;
const PAGES = ["./", "tarifs/", "diagnostic/", "appels-ia/", "sur-mesure/", "confidentialite/", "en/", "en/pricing/", "en/diagnostic/", "en/ai-calls/", "en/custom/", "en/terms/"];

test("no running text on the home page is set below 12 px, and body copy is 17 px", async ({ page }) => {
  await page.goto("./");
  const tooSmall = await page.evaluate((min) => {
    return [...document.querySelectorAll("main *")]
      .filter((el) => !el.closest(".sr-only, [aria-hidden=true]") && [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim().length > 12))
      .filter((el) => parseFloat(getComputedStyle(el).fontSize) < min)
      .map((el) => `${getComputedStyle(el).fontSize} ${(el.textContent ?? "").trim().slice(0, 40)}`);
  }, MIN_RUNNING_TEXT_PX);
  expect(tooSmall).toEqual([]);
  const copy = await page.locator("main .copy").evaluateAll((els) => [...new Set(els.map((el) => parseFloat(getComputedStyle(el).fontSize)))]);
  expect(copy).toEqual([BODY_TEXT_PX]);
});

test("headlines use Bricolage Grotesque and running text Instrument Sans, both loaded from this site", async ({ page }) => {
  const fontRequests: string[] = [];
  page.on("request", (r) => r.resourceType() === "font" && fontRequests.push(r.url()));
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
  const families = await page.evaluate(() => ({ h1: getComputedStyle(document.querySelector("h1")!).fontFamily, p: getComputedStyle(document.querySelector("main p")!).fontFamily }));
  expect(families.h1).toMatch(/bricolage/i);
  expect(families.p).toMatch(/instrument/i);
  expect(await page.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").length)).toBeGreaterThanOrEqual(2);
  expect(fontRequests.length).toBeGreaterThan(0);
  for (const url of fontRequests) expect(new URL(url).host).toBe("localhost:4173");
});

for (const path of PAGES) {
  test(`/${path === "./" ? "" : path} never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    await scrollThrough(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBe(0);
  });
}

test("phones: every button is at least 44 px tall", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone layout only");
  await page.goto("./");
  const small = await page.locator("header a.btn, header button, main .btn").evaluateAll(
    (els, min) => els.filter((el) => el.getBoundingClientRect().height > 0 && el.getBoundingClientRect().height < min).map((el) => el.textContent?.trim()),
    MIN_TAP_TARGET_PX,
  );
  expect(small).toEqual([]);
});

test("the one red plan card is Croissance", async ({ page }) => {
  await page.goto("tarifs/");
  const backgrounds = await page.locator("[data-tier]").evaluateAll((els) => els.map((el) => [el.getAttribute("data-tier"), getComputedStyle(el).backgroundColor]));
  expect(backgrounds).toEqual([
    ["essentiel", "rgba(0, 0, 0, 0)"],
    ["croissance", "rgb(211, 38, 26)"],
    ["premium", "rgba(0, 0, 0, 0)"],
  ]);
});

test("no yellow left anywhere: every former yellow surface is ketchup red", async ({ page }) => {
  const YELLOW = "rgb(244, 180, 0)";
  for (const path of ["./", "tarifs/", "diagnostic/", "confidentialite/", "en/"]) {
    await page.goto(path);
    const yellow = await page.evaluate((y) => [...document.querySelectorAll("*")].filter((el) => {
      const s = getComputedStyle(el);
      return [s.backgroundColor, s.borderTopColor, s.color].includes(y);
    }).map((el) => el.tagName), YELLOW);
    expect(yellow, path).toEqual([]);
  }
  await page.goto("./");
  await expect(page.locator("section[aria-labelledby=closer-h2]")).toHaveCSS("background-color", "rgb(211, 38, 26)");
});

test("on a red band the keyboard focus ring turns white so it stays visible @desktop-only", async ({ page }) => {
  await page.goto("tarifs/");
  const cta = page.locator("section[aria-labelledby=pricing-human-h2] a");
  await cta.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(cta).toBeFocused();
  await expect(cta).toHaveCSS("outline-color", "rgb(255, 255, 255)");
});

/** Any painted colour whose blue channel outweighs its red one reads as blue or blue-grey. */
const BLUE_MARGIN = 8;

test("no blue anywhere: every painted colour is red, warm neutral, black or white", async ({ page }) => {
  for (const path of ["./", "tarifs/", "diagnostic/", "confidentialite/", "en/", "en/pricing/"]) {
    await page.goto(path);
    await scrollThrough(page);
    const blue = await page.evaluate((margin) => {
      const props = ["color", "backgroundColor", "borderTopColor", "borderBottomColor", "fill", "stroke"] as const;
      const found = new Set<string>();
      for (const el of document.querySelectorAll("body *")) {
        const s = getComputedStyle(el);
        for (const prop of props) {
          const m = s[prop].match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/);
          if (!m || m[4] === "0") continue;
          if (Number(m[3]) > Number(m[1]) + margin) found.add(`${el.tagName.toLowerCase()} ${prop} ${s[prop]}`);
        }
      }
      return [...found];
    }, BLUE_MARGIN);
    expect(blue, path).toEqual([]);
  }
});

test("every package card's price line sits at the same height, on home and on the packages page", async ({ page, isMobile }) => {
  test.skip(isMobile, "cards stack on phones; this checks the three-across layout");
  for (const path of ["./", "tarifs/", "en/pricing/"]) {
    await page.goto(path);
    const tops = await page.locator("[data-tier] .display-price").evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
    expect(new Set(tops).size, `${path} ${tops}`).toBe(1);
  }
});
