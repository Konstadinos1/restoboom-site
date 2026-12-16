import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { chromium, type Page, type TestInfo } from "@playwright/test";
import { expect, scrollThrough, setConsent, test } from "../e2e/fixtures";

/**
 * Evidence for the video-first launch preview (owner's brief, Dec 16 2026): every changed screen in French and English,
 * at 1440 px (project "desktop") and 500 px (project "w500"), error and edge states, and one video per test in
 * evidence/runs/. The lead endpoint is mocked by the fixtures, so no real request leaves the browser.
 * Screenshots land in evidence/launch-kit/<project>/NN-name.png.
 */
const DIR = "evidence/launch-kit";

async function shot(page: Page, info: TestInfo, name: string, fullPage = false): Promise<void> {
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${DIR}/${info.project.name}/${name}.png`, fullPage });
}

async function shotOf(page: Page, info: TestInfo, selector: string, name: string): Promise<void> {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await el.screenshot({ path: `${DIR}/${info.project.name}/${name}.png` });
}

/** Waits for the hero phone's messages to finish playing (about 3 s once on screen). */
async function waitForPhone(page: Page): Promise<void> {
  const phone = page.locator("figure:has(.thread-step)");
  await phone.scrollIntoViewIfNeeded();
  await expect(phone.locator(".thread-step").last()).toHaveCSS("opacity", "1", { timeout: 8_000 });
}

async function slowScroll(page: Page, to?: number): Promise<void> {
  const height = to ?? (await page.evaluate(() => document.documentElement.scrollHeight));
  for (let y = 0; y < height; y += 320) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "smooth" }), y);
    await page.waitForTimeout(320);
  }
}

test.beforeEach(async ({ page }) => setConsent(page, "denied"));

test("@launch-kit main flow, French: home → Appels IA demo request → Sur mesure → contact form", async ({ page }, info) => {
  await page.goto("./");
  await shot(page, info, "01-fr-home-hero-start");
  await waitForPhone(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }));
  await shot(page, info, "02-fr-home-hero-phone-done");
  await shotOf(page, info, "figure:has(.thread-step)", "03-fr-home-phone-30-day-campaign");
  await page.getByRole("link", { name: "Voir les trois services" }).click();
  await page.waitForTimeout(700);
  await shot(page, info, "04-fr-home-three-services");
  await shotOf(page, info, "[data-service=aiCalls]", "05-fr-home-card-appels-ia");
  await shotOf(page, info, "[data-service=custom]", "06-fr-home-card-sur-mesure");
  await page.locator("summary", { hasText: /Comment savez-vous si la promo a marché/ }).click();
  await shotOf(page, info, "#faq-h2 ~ *", "07-fr-home-faq-30-day-review-open");
  await shotOf(page, info, "#closer-h2", "08-fr-home-closer");
  await shot(page, info, "09-fr-home-full", true);
  await page.locator("[data-service=aiCalls]").getByRole("link", { name: "Voir Appels IA" }).click();
  await expect(page).toHaveURL(/\/appels-ia\/$/);
  await page.waitForTimeout(800);
  await shot(page, info, "10-fr-appels-ia-top-demo-first");
  await shotOf(page, info, "#ai-calls-steps-h2", "11-fr-appels-ia-demo-checks-heading");
  await page.locator("#ai-calls-steps-h2").scrollIntoViewIfNeeded();
  await shot(page, info, "12-fr-appels-ia-demo-checks");
  await shot(page, info, "13-fr-appels-ia-full", true);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }));
  await page.getByRole("link", { name: "Demander une démo" }).click();
  await page.waitForTimeout(900);
  await shot(page, info, "14-fr-demo-form-empty");
  await page.getByTestId("lead-submit").click();
  await page.waitForTimeout(800);
  await shot(page, info, "15-fr-demo-form-errors");
  await page.selectOption("#df-pilot_weekly_calls", "300-700");
  await page.selectOption("#df-locations", "2-5");
  await page.locator("#df-pilot_ordering_system").pressSequentially("Caisse et téléphone", { delay: 20 });
  await page.locator("#df-name").pressSequentially("Julie Tremblay", { delay: 20 });
  await page.locator("#df-email").pressSequentially("julie@casse-croute-test", { delay: 20 });
  await page.locator("#df-restaurant").pressSequentially("Casse-croûte Test", { delay: 20 });
  await page.getByTestId("lead-submit").click();
  await page.waitForTimeout(700);
  await shot(page, info, "16-fr-demo-form-bad-email");
  await page.fill("#df-email", "julie@casse-croute-test.ca");
  await page.check("#df-consent");
  await shot(page, info, "17-fr-demo-form-filled");
  await page.getByTestId("lead-submit").click();
  await expect(page.getByTestId("lead-success")).toBeVisible();
  await page.waitForTimeout(900);
  await shot(page, info, "18-fr-demo-form-sent-mocked");
  await page.goto("sur-mesure/");
  await page.waitForTimeout(700);
  await shot(page, info, "19-fr-sur-mesure-top");
  await shotOf(page, info, "#custom-steps-h2", "20-fr-sur-mesure-steps-heading");
  await page.locator("[data-testid=custom-note]").scrollIntoViewIfNeeded();
  await shot(page, info, "21-fr-sur-mesure-steps-and-price-note");
  await shotOf(page, info, "[data-testid=monday-example]", "22-fr-sur-mesure-monday-report");
  await shot(page, info, "23-fr-sur-mesure-full", true);
  await page.getByRole("link", { name: "Parlons-en" }).last().click();
  await expect(page).toHaveURL(/\/diagnostic\/$/);
  await page.waitForTimeout(700);
  await shot(page, info, "24-fr-contact-form-from-sur-mesure");
});

test("@launch-kit English: home, AI calls, Custom and packages", async ({ page }, info) => {
  await page.goto("en/");
  await waitForPhone(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }));
  await shot(page, info, "30-en-home-hero");
  await shotOf(page, info, "figure:has(.thread-step)", "31-en-home-phone");
  await page.locator("#services").scrollIntoViewIfNeeded();
  await shot(page, info, "32-en-home-three-services");
  await page.locator("summary", { hasText: /How do you know whether the promo worked/ }).click();
  await shotOf(page, info, "#faq-h2 ~ *", "33-en-home-faq-review-open");
  await shotOf(page, info, "#closer-h2", "34-en-home-closer");
  await shot(page, info, "35-en-home-full", true);
  await page.goto("en/ai-calls/");
  await page.waitForTimeout(700);
  await shot(page, info, "36-en-ai-calls-top-demo-first");
  await page.locator("summary", { hasText: "What if nobody picks up the transfer?" }).click();
  await shotOf(page, info, "#ai-calls-faq-h2", "37-en-ai-calls-faq-heading");
  await page.locator("summary", { hasText: "What if nobody picks up the transfer?" }).scrollIntoViewIfNeeded();
  await shot(page, info, "38-en-ai-calls-faq-no-pickup-open");
  await shot(page, info, "39-en-ai-calls-full", true);
  await page.goto("en/custom/");
  await page.waitForTimeout(700);
  await shot(page, info, "40-en-custom-top");
  await shotOf(page, info, "[data-testid=monday-example]", "41-en-custom-monday-report");
  await shot(page, info, "42-en-custom-full", true);
  await page.goto("en/pricing/");
  await page.waitForTimeout(700);
  await shot(page, info, "43-en-pricing-top");
  await page.locator("summary", { hasText: "What's in the review?" }).click();
  await page.locator("summary", { hasText: "What's in the review?" }).scrollIntoViewIfNeeded();
  await shot(page, info, "44-en-pricing-faq-review-open");
  await page.goto("tarifs/");
  await page.waitForTimeout(700);
  await shot(page, info, "45-fr-tarifs-top");
  await page.locator("summary", { hasText: /Que contient le bilan/ }).click();
  await page.locator("summary", { hasText: /Que contient le bilan/ }).scrollIntoViewIfNeeded();
  await shot(page, info, "46-fr-tarifs-faq-bilan-open");
});

test.describe("backend down", () => {
  test.use({ leadStatus: { code: 500 } });
  test("@launch-kit English demo request shows the failure line and the email fallback", async ({ page }, info) => {
    await page.goto("en/ai-calls/");
    await page.getByRole("link", { name: "Book a demo" }).click();
    await page.selectOption("#df-pilot_weekly_calls", "unknown");
    await page.selectOption("#df-locations", "2-5");
    await page.fill("#df-pilot_ordering_system", "Phone and counter");
    await page.fill("#df-name", "Sam Lee");
    await page.fill("#df-email", "sam@pizza-test.ca");
    await page.fill("#df-restaurant", "Pizza Test");
    await page.check("#df-consent");
    await page.getByTestId("lead-submit").click();
    await expect(page.getByTestId("lead-status")).toContainText("Something went wrong");
    await page.getByTestId("lead-status").scrollIntoViewIfNeeded();
    await shot(page, info, "50-en-demo-form-backend-down");
  });
});

test("@launch-kit edge states: reduced motion, no JavaScript", async ({ browser }, info) => {
  const viewport = info.project.use.viewport ?? { width: 1440, height: 900 };
  const reduced = await browser.newContext({ reducedMotion: "reduce", viewport });
  const page = await reduced.newPage();
  await page.addInitScript(() => window.localStorage.setItem("rb_consent", "denied"));
  await page.goto("http://localhost:4173/restoboom-site/");
  await page.waitForTimeout(500);
  const opacities = await page.locator(".thread-step").evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
  expect(opacities.every((o) => o === "1")).toBe(true);
  await page.locator("figure:has(.thread-step)").screenshot({ path: `${DIR}/${info.project.name}/60-fr-phone-reduced-motion.png` });
  await reduced.close();
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport });
  const p2 = await noJs.newPage();
  await p2.goto("http://localhost:4173/restoboom-site/sur-mesure/");
  await expect(p2.getByTestId("monday-example").locator("tbody tr")).toHaveCount(5);
  await p2.screenshot({ path: `${DIR}/${info.project.name}/61-fr-sur-mesure-no-js.png`, fullPage: true });
  await noJs.close();
});

const CHANGED = ["./", "en/", "tarifs/", "en/pricing/", "appels-ia/", "en/ai-calls/", "sur-mesure/", "en/custom/"];

test("@launch-kit layout metrics: no sideways scroll, layout shift per page", async ({ page }, info) => {
  test.setTimeout(180_000);
  const rows: { path: string; overflowPx: number; cls: number; h1: string; title: string; description: string }[] = [];
  for (const path of CHANGED) {
    await page.addInitScript(() => {
      (window as unknown as { __cls: number }).__cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
          if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(path);
    await scrollThrough(page);
    await page.waitForTimeout(400);
    rows.push(
      await page.evaluate((p) => ({
        path: p,
        overflowPx: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        cls: Math.round((window as unknown as { __cls: number }).__cls * 1000) / 1000,
        h1: document.querySelector("h1")?.textContent ?? "",
        title: document.title,
        description: document.querySelector("meta[name=description]")?.getAttribute("content") ?? "",
      }), path),
    );
  }
  mkdirSync(`${DIR}/${info.project.name}`, { recursive: true });
  writeFileSync(`${DIR}/${info.project.name}/metrics.json`, JSON.stringify(rows, null, 2));
  for (const r of rows) expect(r.overflowPx, r.path).toBe(0);
});

test("@launch-kit link-preview images, regenerated from scripts/generate-images.mjs @desktop-only", async ({}, info) => {
  test.skip(info.project.name !== "desktop");
  execFileSync("node", ["scripts/generate-images.mjs"], { env: { ...process.env, PW_CHROMIUM_PATH: chromium.executablePath() }, stdio: "inherit" });
  mkdirSync(`${DIR}/og`, { recursive: true });
  for (const f of ["og-fr.png", "og-en.png"]) copyFileSync(`public/${f}`, `${DIR}/og/${f}`);
});
