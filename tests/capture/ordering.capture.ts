import { mkdirSync, writeFileSync } from "node:fs";
import type { Page, TestInfo } from "@playwright/test";
import { expect, setConsent, test } from "../e2e/fixtures";

/** Screenshots land in evidence/ordering/<project>/NN-name.png; each test also leaves a video in evidence/runs/. */
const NARROW_VIEWPORT = { width: 500, height: 900 };

async function shot(page: Page, info: TestInfo, name: string, fullPage = false): Promise<void> {
  await page.waitForTimeout(300);
  await page.screenshot({ path: `evidence/ordering/${info.project.name}/${name}.png`, fullPage });
}

async function shotSection(page: Page, info: TestInfo, name: string): Promise<void> {
  const section = page.getByTestId("ordering");
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await section.screenshot({ path: `evidence/ordering/${info.project.name}/${name}.png` });
}

/** Records where the section's top sits a moment apart: a moving top means something above it shifted the layout. */
async function sectionTopShift(page: Page): Promise<number> {
  const top = () => page.getByTestId("ordering").evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  const first = await top();
  await page.waitForTimeout(1500);
  return Math.abs((await top()) - first);
}

test.beforeEach(async ({ page }) => setConsent(page, "denied"));

test("main flow, French: home → order-taking → mock call order answer → demo request form", async ({ page }, info) => {
  await page.goto("./");
  await page.waitForTimeout(1200);
  const block = page.locator("[data-service=aiCalls]");
  await block.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await block.screenshot({ path: `evidence/ordering/${info.project.name}/01-home-ai-calls-block-fr.png` });
  await block.getByTestId("service-addon").getByRole("link", { name: "Voir comment" }).click();
  await expect(page).toHaveURL(/\/appels-ia\/#commandes$/);
  await page.waitForTimeout(1000);
  await shot(page, info, "02-landed-on-order-taking-fr");
  const shift = await sectionTopShift(page);
  mkdirSync(`evidence/ordering/${info.project.name}`, { recursive: true });
  writeFileSync(`evidence/ordering/${info.project.name}/layout-shift.txt`, `section top moved ${shift}px in 1.5 s after landing on #commandes\n`);
  await shotSection(page, info, "03-ordering-section-fr");
  for (let i = 0; i < 4; i++) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(400);
  }
  await page.getByRole("button", { name: "J'aimerais commander." }).scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "J'aimerais commander." }).click();
  await page.waitForTimeout(1200);
  await shot(page, info, "04-mock-call-order-answer-fr");
  await page.getByTestId("ordering").getByRole("link", { name: "Essayer avec ma caisse" }).click();
  await expect(page).toHaveURL(/#candidature$/);
  await page.waitForTimeout(900);
  await shot(page, info, "05-demo-request-form-fr");
  await page.getByTestId("lead-submit").click();
  await page.waitForTimeout(900);
  await shot(page, info, "06-demo-request-errors-fr");
});

test("English: home block, order-taking section, FAQ answers on the POS and the price", async ({ page }, info) => {
  await page.goto("en/");
  const block = page.locator("[data-service=aiCalls]");
  await block.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await block.screenshot({ path: `evidence/ordering/${info.project.name}/07-home-ai-calls-block-en.png` });
  await page.goto("en/ai-calls/");
  await page.waitForTimeout(800);
  await shotSection(page, info, "08-ordering-section-en");
  await page.getByText("Does it work with my POS?").click();
  await page.getByText("How much does order-taking cost?").click();
  await page.getByText("How much does order-taking cost?").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await shot(page, info, "09-faq-pos-and-price-open-en");
  await page.getByText("What it doesn't do").scrollIntoViewIfNeeded();
  await shot(page, info, "10-does-not-line-en");
  await shot(page, info, "11-ai-calls-full-en", true);
});

test("French FAQ and the assistant's answer about taking orders into the POS", async ({ page }, info) => {
  await page.goto("appels-ia/");
  await page.getByText("Est-ce que ça fonctionne avec ma caisse ?").click();
  await page.getByText("Combien coûte la prise de commandes ?").click();
  await page.getByText("Combien coûte la prise de commandes ?").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await shot(page, info, "12-faq-caisse-and-price-open-fr");
  await shot(page, info, "13-appels-ia-full-fr", true);
  await page.getByTestId("concierge-launcher").click();
  await page.locator("#rb-concierge-input").fill("Pouvez-vous prendre les commandes au téléphone et les envoyer dans ma caisse ?");
  await page.locator("#rb-concierge-input").press("Enter");
  await page.waitForTimeout(900);
  await shot(page, info, "14-assistant-order-taking-fr");
});

test.describe("500 px wide phone", () => {
  test.use({ viewport: NARROW_VIEWPORT });
  test("the order-taking section and the home block at 500 px, FR and EN", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "one 500 px run is enough");
    for (const [home, service, suffix] of [["./", "appels-ia/", "fr"], ["en/", "en/ai-calls/", "en"]] as const) {
      await page.goto(home);
      const block = page.locator("[data-service=aiCalls]");
      await block.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await block.screenshot({ path: `evidence/ordering/500px/20-home-ai-calls-block-${suffix}.png` });
      await page.goto(service);
      await page.waitForTimeout(600);
      await page.getByTestId("ordering").screenshot({ path: `evidence/ordering/500px/21-ordering-section-${suffix}.png` });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBe(0);
    }
  });
});
