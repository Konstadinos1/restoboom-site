import { expect, isLeadRequest, setConsent, test } from "./fixtures";

test.beforeEach(async ({ page }) => setConsent(page, "denied"));

/** Claims the owner ruled out for « Appels IA » (Dec 13 2026): live with clients, orders, ROI, prices, dates. */
const FORBIDDEN_PILOT_CLAIM = /\$|déjà offert|déjà en service|already live|nos clients l'utilisent|plus de commandes garanties|guaranteed|commandes? (?:directement )?dans votre caisse via|service au volant/i;

test("the menu lists Vidéo, Forfaits, Appels IA and Sur mesure, and marks the service page as current @desktop-only", async ({ page }) => {
  await page.goto("appels-ia/");
  const nav = page.getByRole("navigation", { name: "Navigation principale" });
  await expect(nav.getByRole("link")).toHaveText(["Vidéo", "Forfaits", "Appels IA", "Sur mesure", /EN/, "Parlons-en"]);
  await expect(nav.getByRole("link", { name: "Appels IA" })).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: "Sur mesure" }).click();
  await expect(page).toHaveURL(/\/sur-mesure\/$/);
  await expect(nav.getByRole("link", { name: "Sur mesure" })).toHaveAttribute("aria-current", "page");
});

test("phones reach Appels IA from the menu", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile");
  await page.goto("en/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("#mobile-nav").getByRole("link", { name: "AI calls" }).click();
  await expect(page).toHaveURL(/\/en\/ai-calls\/$/);
  await expect(page.locator("h1")).toHaveText("Answer the phone, even in the middle of the rush.");
});

test("the home page still leads with video", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("h1")).toHaveText("Du contenu qui donne envie de commander.");
  await expect(page.locator("[data-tier]")).toHaveCount(3);
});

for (const [path, status, faqPrice] of [
  ["appels-ia/", "Projet pilote sur invitation. Ce service n'est pas encore offert à nos clients", "aucun prix n'est affiché"],
  ["en/ai-calls/", "Invitation-only pilot. This service isn't offered to our clients yet", "No price is shown"],
] as const) {
  test(`${path} says it's a pilot by application, shows no price and makes no ruled-out claim`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByTestId("pilot-status")).toContainText(status);
    await expect(page.locator("main")).toContainText(faqPrice);
    await expect(page.locator("main")).not.toContainText(FORBIDDEN_PILOT_CLAIM);
    await expect(page.locator("main")).not.toContainText(/\b(?:497|950|3[\s ,]?500)\b/);
  });
}

test("allergy questions go to staff, in the page copy", async ({ page }) => {
  await page.goto("appels-ia/");
  await expect(page.locator("main")).toContainText("Une question d'allergie va toujours à votre équipe");
  await page.goto("en/ai-calls/");
  await expect(page.locator("main")).toContainText("An allergy question always goes to your staff");
});

test("Sur mesure is quote only, with a paid discovery first and no build price", async ({ page }) => {
  await page.goto("sur-mesure/");
  await expect(page.getByTestId("custom-note")).toContainText("chaque projet est sur soumission");
  await expect(page.locator("main")).toContainText("Une découverte payée d'abord.");
  await expect(page.locator("main")).not.toContainText(/\$|1[\s ,]?500/);
  await page.getByRole("link", { name: "Parlons-en" }).last().click();
  await expect(page).toHaveURL(/\/diagnostic\/$/);
});

test("the hero button jumps to the pilot application", async ({ page }) => {
  await page.goto("appels-ia/");
  await page.getByRole("link", { name: "Poser ma candidature" }).click();
  await expect(page).toHaveURL(/#candidature$/);
  await expect(page.getByTestId("pilot-form")).toBeInViewport();
});

test("empty pilot application: the three pilot questions and contact fields are flagged, nothing is sent", async ({ page, captured }) => {
  await page.goto("appels-ia/");
  await page.getByTestId("lead-submit").click();
  await expect(page.locator("form [role=alert]")).toHaveText("Corrigez les champs indiqués.");
  for (const id of ["df-pilot_weekly_calls", "df-locations", "df-pilot_ordering_system", "df-name", "df-email", "df-restaurant"]) {
    await expect(page.locator(`#${id}`)).toHaveAttribute("aria-invalid", "true");
  }
  await expect(page.locator("#df-pilot_weekly_calls-err")).toHaveText("Champ requis.");
  await expect(page.locator("#df-pilot_weekly_calls")).toBeFocused();
  expect(captured.leads).toHaveLength(0);
});

test("happy path: the application posts the pilot answers with the pilot source, then confirms", async ({ page, captured }) => {
  await page.goto("appels-ia/");
  await page.selectOption("#df-pilot_weekly_calls", "300-700");
  await page.selectOption("#df-locations", "2-5");
  await page.fill("#df-pilot_ordering_system", "Caisse et commandes au téléphone");
  await page.fill("#df-name", "Julie Tremblay");
  await page.fill("#df-email", "Julie@Pizzeria-Test.ca");
  await page.fill("#df-restaurant", "Pizzeria Test");
  await page.fill("#df-phone", "(450) 555-0199");
  await page.check("#df-consent");
  await Promise.all([page.waitForRequest(isLeadRequest), page.getByTestId("lead-submit").click()]);
  await expect(page.getByTestId("lead-success")).toContainText("Merci, votre candidature est reçue.");
  expect(captured.leads).toHaveLength(1);
  expect(captured.leads[0]).toMatchObject({
    source: "appels-ia-pilot",
    pilot_weekly_calls: "300-700",
    locations: "2-5",
    pilot_ordering_system: "Caisse et commandes au téléphone",
    email: "julie@pizzeria-test.ca",
    phone: "+14505550199",
    locale: "fr",
    consent: true,
  });
});

test("the diagnostic form still sends no pilot answers", async ({ page, captured }) => {
  await page.goto("diagnostic/");
  await page.fill("#df-name", "Julie Tremblay");
  await page.fill("#df-email", "julie@resto.ca");
  await page.fill("#df-restaurant", "Resto du Coin");
  await page.check("#df-consent");
  await Promise.all([page.waitForRequest(isLeadRequest), page.getByTestId("lead-submit").click()]);
  await expect(page.getByTestId("lead-success")).toBeVisible();
  expect(captured.leads[0]).toMatchObject({ source: "marketing-site", pilot_weekly_calls: null, pilot_ordering_system: null });
});

test.describe("when the lead backend fails", () => {
  test.use({ leadStatus: { code: 500 } });
  test("the English application shows the failure line with the email fallback", async ({ page }) => {
    await page.goto("en/ai-calls/");
    await page.selectOption("#df-pilot_weekly_calls", "unknown");
    await page.selectOption("#df-locations", "6+");
    await page.fill("#df-pilot_ordering_system", "Paper and phone");
    await page.fill("#df-name", "Sam Lee");
    await page.fill("#df-email", "sam@franchise-test.ca");
    await page.fill("#df-restaurant", "Franchise Test");
    await page.check("#df-consent");
    await page.getByTestId("lead-submit").click();
    await expect(page.getByTestId("lead-status")).toContainText("Something went wrong. Try again or write to us:");
    await expect(page.getByTestId("lead-status").getByRole("link")).toHaveAttribute("href", /subject=Application%20for%20the%20AI%20calls%20pilot/);
  });
});
