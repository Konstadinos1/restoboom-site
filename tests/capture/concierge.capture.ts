import type { Page, TestInfo } from "@playwright/test";
import { expect, setConsent, test } from "../e2e/fixtures";

/** Screenshots land in evidence/concierge/<project>/NN-name.png; each test also leaves a video in evidence/runs/. */
async function shot(page: Page, info: TestInfo, name: string): Promise<void> {
  await page.waitForTimeout(250);
  await page.screenshot({ path: `evidence/concierge/${info.project.name}/${name}.png` });
}

async function ask(page: Page, text: string): Promise<void> {
  await page.locator("#rb-concierge-input").fill(text);
  await page.waitForTimeout(400);
  await page.locator("#rb-concierge-input").press("Enter");
  await page.waitForTimeout(700);
}

async function chip(page: Page, name: string): Promise<void> {
  // French labels use no-break spaces before « ? » and « : », so match any kind of space.
  const pattern = new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[\\s\\u00a0]")}$`);
  await page.getByTestId("concierge-choices").getByRole("button", { name: pattern }).click();
  await page.waitForTimeout(700);
}

test.beforeEach(async ({ page }) => setConsent(page, "denied"));

test("main flow, French: services, guided path, demo, then the form", async ({ page }, info) => {
  await page.goto("./");
  await page.waitForTimeout(1200);
  await shot(page, info, "01-home-launcher-fr");
  await page.getByTestId("concierge-launcher").click();
  await shot(page, info, "02-open-greeting-fr");
  await chip(page, "Vos services");
  await shot(page, info, "03-services-fr");
  await chip(page, "Appels IA");
  await shot(page, info, "04-ai-calls-fr");
  await ask(page, "Combien ça coûte ?");
  await shot(page, info, "05-price-by-quote-fr");
  await ask(page, "bonjour");
  await chip(page, "Par où commencer ?");
  await chip(page, "Pizzeria");
  await chip(page, "1");
  await chip(page, "Plus de commandes avec des vidéos");
  await shot(page, info, "06-guide-result-fr");
  await chip(page, "Recommencer");
  await chip(page, "Essayer une démo");
  await chip(page, "Démo : menu de pizzeria");
  await ask(page, "Avez-vous des pizzas végé ?");
  await shot(page, info, "07-demo-pizzeria-fr");
  await chip(page, "Quitter la démo");
  await chip(page, "Essayer une démo");
  await chip(page, "Démo : débordement de franchise");
  await ask(page, "Laquelle ferme le plus tard ?");
  await shot(page, info, "08-demo-franchise-fr");
  await chip(page, "Quitter la démo");
  await chip(page, "Parler à quelqu'un");
  await shot(page, info, "09-human-handoff-fr");
  await page.getByTestId("concierge-log").locator("li[data-from=bot]").last().getByRole("link", { name: "Remplir le formulaire" }).click();
  await expect(page).toHaveURL(/\/diagnostic\/$/);
  await page.waitForTimeout(800);
  await shot(page, info, "10-form-after-handoff-fr");
});

test("English, language switch, unknown question, contact details, rate limit", async ({ page }, info) => {
  await page.goto("en/");
  await page.getByTestId("concierge-launcher").click();
  await shot(page, info, "11-open-greeting-en");
  await ask(page, "What's the capital of Peru?");
  await shot(page, info, "12-unknown-en");
  await ask(page, "Call me at (514) 555-0123");
  await shot(page, info, "13-contact-masked-en");
  await ask(page, "en français svp");
  await shot(page, info, "14-switched-to-fr");
  for (let i = 0; i < 8; i++) await page.locator("#rb-concierge-input").fill(`q${i}`).then(() => page.locator("#rb-concierge-input").press("Enter"));
  await page.waitForTimeout(400);
  await shot(page, info, "15-rate-limited-fr");
});

test("button placement against the inquiry buttons, and the failure fallback", async ({ page }, info) => {
  await page.goto("./");
  await page.locator("section[aria-labelledby=closer-h2] .btn").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await shot(page, info, "16-launcher-near-closing-cta");
  await page.goto("diagnostic/");
  await page.getByTestId("lead-submit").evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
  await shot(page, info, "17-launcher-near-form-submit");
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await shot(page, info, "18-launcher-page-bottom");
  await page.goto("./");
  await page.waitForLoadState("networkidle");
  await page.route(/\/_next\/static\/chunks\/.*\.js$/, (route) => route.abort());
  await page.getByTestId("concierge-launcher").click();
  await expect(page.getByTestId("concierge-failed")).toBeVisible();
  await shot(page, info, "19-load-failure-fallback");
});
