import { expect, setConsent, test } from "./fixtures";

/** Editorial markers left in the copy while drafting; none may reach a public page. */
const DRAFT_MARKER = /\[(?:PLACEHOLDER|FAIRE VALIDER|TO BE REVIEWED)/;
const PAGES = ["./", "en/", "tarifs/", "en/pricing/", "diagnostic/", "en/diagnostic/", "appels-ia/", "en/ai-calls/", "sur-mesure/", "en/custom/", "confidentialite/", "en/privacy/", "conditions/", "en/terms/"];

test.beforeEach(async ({ page }) => setConsent(page, "denied"));

for (const path of PAGES) {
  test(`${path} ships without drafting markers`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("body")).not.toContainText(DRAFT_MARKER);
  });
}

test("the privacy policy names the person in charge of personal information (Law 25)", async ({ page }) => {
  await page.goto("confidentialite/");
  await expect(page.locator("main")).toContainText("Responsable de la protection des renseignements personnels : Konstadinos Aivaliotis");
  await page.goto("en/privacy/");
  await expect(page.locator("main")).toContainText("Person in charge of the protection of personal information: Konstadinos Aivaliotis");
});

/** The texting-platform pitch and its prices, retired on Dec 10, 2026 (copy deck v3.0). */
const RETIRED_PITCH = /texto|\bSMS\b|appel manqué|missed call|15 secondes|15 seconds|LCAP|CASL|diagnostic gratuit|free diagnostic|\b149\b|\b449\b|1[\s  ,]?299|réception automatisée|front desk/i;
const MARKETING_PAGES = ["./", "en/", "tarifs/", "en/pricing/", "diagnostic/", "en/diagnostic/", "appels-ia/", "en/ai-calls/", "sur-mesure/", "en/custom/", "confidentialite/", "en/privacy/", "conditions/", "en/terms/"];

for (const path of MARKETING_PAGES) {
  test(`${path} carries no retired pitch, in the page or in its metadata`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("body")).not.toContainText(RETIRED_PITCH);
    const head = await page.evaluate(() =>
      [document.title, ...[...document.querySelectorAll("meta[name=description], meta[property^='og:'], meta[name^='twitter:'], script[type='application/ld+json']")].map((el) => el.getAttribute("content") ?? el.textContent ?? "")].join("\n"),
    );
    expect(head).not.toMatch(RETIRED_PITCH);
  });
}

test("both plan pages show three priced video plans and the one-time Launch package", async ({ page }) => {
  for (const [path, prices, launch] of [
    ["tarifs/", [/1\s195\s\$/, /1\s895\s\$/, /3\s295\s\$/], /Lancement.*1\s695\s\$/],
    ["en/pricing/", [/\$1,195/, /\$1,895/, /\$3,295/], /Launch package.*\$1,695/],
  ] as const) {
    await page.goto(path);
    const cards = page.locator("[data-tier]");
    await expect(cards).toHaveCount(3);
    for (const [i, price] of prices.entries()) await expect(cards.nth(i).locator(".display-price")).toHaveText(price);
    await expect(page.locator("[data-launch]")).toHaveText(launch);
    await expect(page.locator("main")).not.toContainText(/voix|voice|vocal|\bIA\b|\bAI\b/i);
  }
});
