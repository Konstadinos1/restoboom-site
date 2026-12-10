import { expect, setConsent, test } from "./fixtures";

/** Editorial markers left in the copy while drafting; none may reach a public page. */
const DRAFT_MARKER = /\[(?:PLACEHOLDER|FAIRE VALIDER|TO BE REVIEWED)/;
const PAGES = ["./", "en/", "tarifs/", "en/pricing/", "diagnostic/", "en/diagnostic/", "confidentialite/", "en/privacy/", "conditions/", "en/terms/"];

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
const MARKETING_PAGES = ["./", "en/", "tarifs/", "en/pricing/", "diagnostic/", "en/diagnostic/"];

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

test("both package pages quote instead of pricing, three cards each", async ({ page }) => {
  for (const [path, label] of [["tarifs/", "Sur soumission"], ["en/pricing/", "On quote"]] as const) {
    await page.goto(path);
    await expect(page.locator("[data-tier]")).toHaveCount(3);
    await expect(page.locator("[data-tier]").filter({ hasText: label })).toHaveCount(3);
    await expect(page.locator("main")).not.toContainText(/\d\s?\$|\$\s?\d/);
  }
});
