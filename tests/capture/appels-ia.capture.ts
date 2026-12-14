import type { Page, TestInfo } from "@playwright/test";
import { expect, setConsent, test } from "../e2e/fixtures";

/** Screenshots land in evidence/appels-ia/<project>/NN-name.png; each test also leaves a video in evidence/runs/. */
async function shot(page: Page, info: TestInfo, name: string, fullPage = false): Promise<void> {
  await page.waitForTimeout(300);
  await page.screenshot({ path: `evidence/appels-ia/${info.project.name}/${name}.png`, fullPage });
}

async function openNavLink(page: Page, info: TestInfo, name: string): Promise<void> {
  if (info.project.name === "mobile") {
    await page.getByRole("button", { name: /^(Menu)$/ }).click();
    await page.waitForTimeout(500);
    await shot(page, info, "02-mobile-menu-open");
    await page.locator("#mobile-nav").getByRole("link", { name }).click();
  } else {
    await page.getByRole("navigation", { name: /Navigation principale|Main navigation/ }).getByRole("link", { name }).hover();
    await page.waitForTimeout(400);
    await shot(page, info, "02-desktop-nav-hover");
    await page.getByRole("navigation", { name: /Navigation principale|Main navigation/ }).getByRole("link", { name }).click();
  }
}

async function slowScroll(page: Page): Promise<void> {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 350) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "smooth" }), y);
    await page.waitForTimeout(350);
  }
}

test.beforeEach(async ({ page }) => setConsent(page, "denied"));

test("main flow, French: menu → Appels IA → empty submit → application sent", async ({ page }, info) => {
  await page.goto("./");
  await page.waitForTimeout(1500);
  await shot(page, info, "01-home-header-fr");
  await openNavLink(page, info, "Appels IA");
  await expect(page).toHaveURL(/\/appels-ia\/$/);
  await page.waitForTimeout(800);
  await shot(page, info, "03-appels-ia-top-fr");
  await shot(page, info, "04-appels-ia-full-fr", true);
  await slowScroll(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.getByRole("link", { name: "Poser ma candidature" }).click();
  await page.waitForTimeout(900);
  await shot(page, info, "05-application-empty-fr");
  await page.getByTestId("lead-submit").click();
  await page.waitForTimeout(900);
  await shot(page, info, "06-application-errors-fr");
  await page.selectOption("#df-pilot_weekly_calls", "300-700");
  await page.selectOption("#df-locations", "2-5");
  await page.locator("#df-pilot_ordering_system").pressSequentially("Caisse et commandes au téléphone", { delay: 25 });
  await page.locator("#df-name").pressSequentially("Julie Tremblay", { delay: 25 });
  await page.locator("#df-email").pressSequentially("julie@pizzeria-test.ca", { delay: 25 });
  await page.locator("#df-restaurant").pressSequentially("Pizzeria Test", { delay: 25 });
  await page.locator("#df-phone").pressSequentially("4505550199", { delay: 25 });
  await page.fill("#df-email", "julie@pizzeria-test");
  await page.getByTestId("lead-submit").click();
  await page.waitForTimeout(700);
  await shot(page, info, "07-application-email-error-fr");
  await page.fill("#df-email", "julie@pizzeria-test.ca");
  await page.check("#df-consent");
  await page.waitForTimeout(400);
  await shot(page, info, "08-application-filled-fr");
  await page.getByTestId("lead-submit").click();
  await expect(page.getByTestId("lead-success")).toBeVisible();
  await page.waitForTimeout(1200);
  await shot(page, info, "09-application-sent-fr");
});

test("English page, failure fallback and Sur mesure in both languages", async ({ page }, info) => {
  await page.goto("en/ai-calls/");
  await page.waitForTimeout(800);
  await shot(page, info, "10-ai-calls-top-en");
  await shot(page, info, "11-ai-calls-full-en", true);
  await page.getByTestId("lead-submit").scrollIntoViewIfNeeded();
  await page.getByTestId("lead-submit").click();
  await shot(page, info, "12-application-errors-en");
  await page.goto("sur-mesure/");
  await page.waitForTimeout(600);
  await shot(page, info, "14-sur-mesure-full-fr", true);
  await page.goto("en/custom/");
  await page.waitForTimeout(600);
  await shot(page, info, "15-custom-full-en", true);
  await page.goto("appels-ia/");
  await page.locator("footer").scrollIntoViewIfNeeded();
  await shot(page, info, "16-footer-links-fr");
});

test.describe("backend down", () => {
  test.use({ leadStatus: { code: 500 } });
  test("the English application shows the failure line and the email fallback", async ({ page }, info) => {
    await page.goto("en/ai-calls/#candidature");
    await page.selectOption("#df-pilot_weekly_calls", "unknown");
    await page.selectOption("#df-locations", "6+");
    await page.fill("#df-pilot_ordering_system", "Paper and phone");
    await page.fill("#df-name", "Sam Lee");
    await page.fill("#df-email", "sam@franchise-test.ca");
    await page.fill("#df-restaurant", "Franchise Test");
    await page.check("#df-consent");
    await page.getByTestId("lead-submit").click();
    await expect(page.getByTestId("lead-status")).toContainText("Something went wrong");
    await page.getByTestId("lead-status").scrollIntoViewIfNeeded();
    await shot(page, info, "13-application-failure-en");
  });
});

test("the assistant describes Appels IA as a pilot and links to it", async ({ page }, info) => {
  await page.goto("./");
  await page.getByTestId("concierge-launcher").click();
  await page.locator("#rb-concierge-input").fill("Faites-vous des appels IA ?");
  await page.locator("#rb-concierge-input").press("Enter");
  await page.waitForTimeout(800);
  await shot(page, info, "17-assistant-appels-ia-fr");
  await page.getByTestId("concierge-log").locator("li[data-from=bot]").last().getByRole("link", { name: "Voir Appels IA" }).click();
  await expect(page).toHaveURL(/\/appels-ia\/$/);
});

test("header at tablet widths: the menu button below 1024 px, the full menu from 1024 px @desktop-only", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  for (const width of [1023, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("appels-ia/");
    await page.waitForTimeout(500);
    await page.screenshot({ path: `evidence/appels-ia/desktop/18-header-${width}px.png`, clip: { x: 0, y: 0, width, height: 120 } });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBe(0);
  }
});
