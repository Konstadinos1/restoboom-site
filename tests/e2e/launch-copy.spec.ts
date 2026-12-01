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
