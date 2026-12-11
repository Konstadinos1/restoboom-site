import { expect, test } from "./fixtures";

const BANNER_FR = "Témoins et mesure d'audience";

test("first visit: a bottom bar asks first, and nothing is stored or sent before consent (Law 25)", async ({ page, captured }) => {
  await page.goto("./?utm_source=newsletter");
  const banner = page.getByRole("dialog", { name: BANNER_FR });
  await expect(banner).toBeVisible();
  // Accept and Decline carry equal weight.
  const [accept, decline] = [banner.getByRole("button", { name: "Accepter" }), banner.getByRole("button", { name: "Refuser" })];
  await expect(accept).toHaveClass(await decline.getAttribute("class") ?? "");
  // The bar sits at the bottom edge of the viewport.
  const box = (await banner.boundingBox())!;
  expect(Math.round(box.y + box.height)).toBe(page.viewportSize()!.height);
  const stored = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage), cookies: document.cookie }));
  expect(stored).toEqual({ local: [], session: [], cookies: "" });
  await expect(page.locator("html")).toHaveAttribute("data-ab-hero", "a");
  await page.waitForTimeout(500);
  expect(captured.events).toHaveLength(0);
});

test("declining keeps it that way across visits", async ({ page, captured }) => {
  await page.goto("./");
  const banner = page.getByRole("dialog", { name: BANNER_FR });
  await page.getByRole("link", { name: /Parlons de votre resto/ }).first().hover();
  await banner.getByRole("button", { name: "Refuser" }).click();
  await expect(banner).toBeHidden();
  await page.reload();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(["rb_consent"]);
  await page.waitForTimeout(500);
  expect(captured.events).toHaveLength(0);
});

test("accepting sends a pageview with the experiment variant, and CTA clicks are tracked", async ({ page, captured }) => {
  await page.goto("en/?ab_hero=a&utm_source=newsletter");
  await page.getByRole("dialog", { name: "Cookies and audience measurement" }).getByRole("button", { name: "Accept" }).click();
  await expect.poll(() => captured.events.map((e) => e.n)).toContain("pageview");
  const pv = captured.events.find((e) => e.n === "pageview")!;
  expect(pv).toMatchObject({ u: "http://localhost:4173/restoboom-site/en/", p: { ab_hero: "a" } });
  expect(JSON.stringify(captured.events)).not.toContain("newsletter");
  await page.getByRole("link", { name: /Let's talk about your restaurant/ }).first().click();
  await expect.poll(() => captured.events.filter((e) => e.n === "cta_click").length).toBeGreaterThan(0);
  expect(captured.events.find((e) => e.n === "cta_click")).toMatchObject({ p: { label: "hero_primary", ab_hero: "a" } });
});

test("after accepting, the A/B bucket is kept; changing to Decline from the footer erases it", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("dialog").getByRole("button", { name: "Accepter" }).click();
  await page.reload();
  expect(await page.evaluate(() => localStorage.getItem("rb_ab_vid"))).toBeTruthy();
  await page.getByRole("button", { name: "Gérer les témoins" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Refuser" }).click();
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(["rb_consent"]);
});

test("the open bar never covers the chat button", async ({ page }) => {
  await page.goto("./");
  const banner = page.getByRole("dialog", { name: BANNER_FR });
  await expect(banner).toBeVisible();
  const launcher = page.locator(".concierge-launcher");
  test.skip((await launcher.count()) === 0, "concierge is off in this build");
  await expect(launcher).toBeVisible();
  const [b, l] = [(await banner.boundingBox())!, (await launcher.boundingBox())!];
  expect(l.y + l.height).toBeLessThanOrEqual(b.y);
});
