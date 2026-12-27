import { expect, isLeadRequest, setConsent, test } from "./fixtures";

test.beforeEach(async ({ page }) => setConsent(page, "denied"));

/** Claims « Appels IA » must never make: clients already using it, guaranteed results, orders into the POS, old wording. */
const FORBIDDEN_CLAIM = /nos clients l'utilisent|déjà utilisé par|already used by|our clients use|garantis|guaranteed|commandes? (?:directement )?dans votre caisse via|service au volant|projet pilote|pilot/i;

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
  await expect(page.locator("h1")).toHaveText("Friday at 6 p.m. Who picks up the phone?");
});

test("the home page offers Appels IA as one of three services, at the same price", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("h1")).toHaveText("On filme votre plat vedette. On vérifie ce qui se vend.");
  const block = page.locator("[data-service=aiCalls]");
  await expect(block.getByTestId("service-price")).toContainText(/497\s\$/);
  await expect(block.getByTestId("service-price")).toContainText("par mois, par adresse");
});

for (const [path, price, unit, setup] of [
  ["appels-ia/", /^497\s\$$/, "par mois, par adresse", /Mise en place\s:\s495\s\$, une fois/],
  ["en/ai-calls/", /^\$497$/, "a month, per location", "Setup: $495, one time"],
] as const) {
  test(`${path} shows $497 a month with a $495 setup and makes no ruled-out claim`, async ({ page }) => {
    await page.goto(path);
    const box = page.getByTestId("ai-calls-price");
    await expect(box.locator(".display-price")).toHaveText(price);
    await expect(box).toContainText(unit);
    await expect(box).toContainText(setup);
    await expect(page.locator("main")).not.toContainText(FORBIDDEN_CLAIM);
    await expect(page.locator("main")).not.toContainText(/\b(?:297|950)\b/);
    await expect(page.locator("main")).not.toContainText(/Aucuns frais de mise en place|No setup fee/);
  });
}

test("allergy questions go to staff, in the page copy", async ({ page }) => {
  await page.goto("appels-ia/");
  await expect(page.locator("main")).toContainText("Une question d'allergie va toujours à votre équipe");
  await page.goto("en/ai-calls/");
  await expect(page.locator("main")).toContainText("An allergy question always goes to your staff");
});

test("Sur mesure starts with a paid assessment of one task, quoted, with no assessment or build price", async ({ page }) => {
  await page.goto("sur-mesure/");
  await expect(page.locator("h1")).toHaveText("Quelle tâche vous prend du temps chaque semaine\u00a0?");
  await expect(page.getByTestId("custom-note")).toContainText("Diagnostic sur soumission. Implantation chiffrée séparément.");
  // The only dollar figures on the page are the labelled, fictional pizza numbers of the Monday report.
  const outsideExample = await page.locator("main > section:not([data-testid=monday-example])").allInnerTexts();
  expect(outsideExample.join(" ")).not.toMatch(/\$|1[\s ,]?500/);
  await expect(page.getByTestId("monday-example")).toContainText("Exemple fictif");
  await page.getByRole("link", { name: "Parlons-en" }).last().click();
  await expect(page).toHaveURL(/\/diagnostic\/$/);
});

test("the demo button jumps to the request form", async ({ page }) => {
  await page.goto("appels-ia/");
  await page.getByRole("link", { name: "Demander une démo" }).click();
  await expect(page).toHaveURL(/#candidature$/);
  await expect(page.getByTestId("pilot-form")).toBeInViewport();
});

test("empty demo request: the three call questions and contact fields are flagged, nothing is sent", async ({ page, captured }) => {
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

test("happy path: the demo request posts the three answers with the Appels IA source, then confirms", async ({ page, captured }) => {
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
  await expect(page.getByTestId("lead-success")).toContainText("On vous écrit dans les 2 jours ouvrables pour fixer la démo d'Appels IA.");
  expect(captured.leads).toHaveLength(1);
  expect(captured.leads[0]).toMatchObject({
    source: "appels-ia",
    pilot_weekly_calls: "300-700",
    locations: "2-5",
    pilot_ordering_system: "Caisse et commandes au téléphone",
    email: "julie@pizzeria-test.ca",
    phone: "+14505550199",
    locale: "fr",
    consent: true,
  });
});

test("the diagnostic form still sends no Appels IA answers", async ({ page, captured }) => {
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
  test("the English demo request shows the failure line with the email fallback", async ({ page }) => {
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
    await expect(page.getByTestId("lead-status").getByRole("link")).toHaveAttribute("href", /subject=AI%20calls%20demo/);
  });
});

for (const [path, h2, soon, firstLine] of [
  ["appels-ia/", "Voir un exemple d'appel.", "Le numéro de démo arrive bientôt.", /assistant démo de RestoBoom, la pizzeria est inventée/],
  ["en/ai-calls/", "See a sample call.", "The demo number is coming soon.", /RestoBoom's demo assistant, and the pizzeria is made up/],
] as const) {
  test(`${path}: with no demo number set, the demo section says the number is coming and shows the sample exchange`, async ({ page }) => {
    await page.goto(path);
    const demo = page.locator("section#demo");
    await expect(demo.getByRole("heading", { level: 2 })).toHaveText(h2);
    await expect(demo.getByTestId("demo-number-soon")).toContainText(soon);
    await expect(demo.locator('a[href^="tel:"]')).toHaveCount(0);
    await expect(demo.getByTestId("voice-demo")).toHaveCount(0);
    await expect(demo.getByTestId("demo-audio")).toHaveCount(0);
    await expect(demo.getByTestId("demo-audio-soon")).toBeVisible();
    const transcript = demo.getByTestId("demo-transcript");
    await transcript.locator("summary").click();
    await expect(transcript.locator("dd").first()).toHaveText(firstLine);
    await expect(transcript.locator("dd").last()).toContainText(path === "appels-ia/" ? "sans danger" : "safe");
    await expect(demo).not.toContainText(FORBIDDEN_CLAIM);
  });
}

test("the demo section sits right under the price, then order-taking, before « Pour qui ? »", async ({ page }) => {
  await page.goto("appels-ia/");
  const order = await page.locator("main section").evaluateAll((els) => els.map((el) => el.getAttribute("aria-labelledby")));
  expect(order.slice(0, 4)).toEqual(["ai-calls-h1", "ai-calls-demo-h2", "ai-calls-ordering-h2", "ai-calls-audience-h2"]);
});

test("mock call: plays line by line with a running timer, nothing shown before Play", async ({ page }) => {
  await page.goto("appels-ia/");
  const call = page.getByTestId("mock-call");
  await expect(call).toHaveAttribute("data-phase", "idle");
  await expect(call.getByTestId("mock-call-lines").locator("li")).toHaveCount(0);
  await call.getByRole("button", { name: "Voir l'appel (30 s)" }).click();
  await expect(call).toHaveAttribute("data-phase", "playing");
  await expect(call.locator("li").first()).toContainText("assistant démo de RestoBoom");
  await expect(call).toContainText(/Appel démo · 0:0\d/);
});

for (const [path, play, ask, answer] of [
  ["appels-ia/", "Voir l'appel (30 s)", "J'aimerais commander.", "je ne prends pas de vraie commande"],
  ["en/ai-calls/", "Watch the call (30 s)", "Vous parlez français?", "Je réponds en français ou en anglais"],
] as const) {
  test(`${path} mock call with reduced motion: whole call at once, then a tapped question gets its written answer`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const call = page.getByTestId("mock-call");
    await call.getByRole("button", { name: play }).click();
    await expect(call).toHaveAttribute("data-phase", "done");
    const lines = call.getByTestId("mock-call-lines").locator("li");
    await expect(lines).toHaveCount(7);
    await expect(lines.last()).toHaveAttribute("data-who", "assistant");
    await call.getByRole("button", { name: ask }).click();
    await expect(lines).toHaveCount(9);
    await expect(lines.nth(7)).toHaveAttribute("data-who", "caller");
    await expect(lines.last()).toContainText(answer);
    await expect(call).not.toContainText(FORBIDDEN_CLAIM);
  });
}

/** POS brands stay off the page until one is confirmed to work with order-taking. */
const POS_BRAND = /\b(?:Square|Clover|Lightspeed|Toast|Maitre'?D|Veloce|Moneris|Shopify|TouchBistro|Revel)\b/i;

for (const [path, h2, price, destinations, cta] of [
  ["appels-ia/", "La commande prise au téléphone, envoyée à votre caisse.", "Incluse", ["votre caisse", "une tablette en cuisine", "une imprimante en cuisine"], "Essayer avec ma caisse"],
  ["en/ai-calls/", "The order taken over the phone, sent to your POS.", "Included", ["your POS", "a kitchen tablet", "a kitchen printer"], "Test it with my POS"],
] as const) {
  test(`${path} sells order-taking as included in the plan, sending the order to the POS or the kitchen`, async ({ page }) => {
    await page.goto(path);
    const section = page.getByTestId("ordering");
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(h2);
    await expect(section.getByTestId("ordering-price")).toContainText(price);
    await expect(section.getByTestId("ordering-price")).toContainText("497");
    await expect(section.getByTestId("ordering-destinations").getByRole("listitem")).toHaveCount(3);
    for (const d of destinations) await expect(section.getByTestId("ordering-destinations")).toContainText(d);
    await expect(section.getByTestId("ordering-ticket")).toContainText("Simulation");
    await expect(page.locator("main")).not.toContainText(POS_BRAND);
    await expect(page.locator("main")).not.toContainText(FORBIDDEN_CLAIM);
    await section.getByRole("link", { name: cta }).click();
    await expect(page).toHaveURL(/#candidature$/);
    await expect(page.getByTestId("pilot-form")).toBeInViewport();
  });
}

test("order-taking keeps allergies with staff and never takes a card number", async ({ page }) => {
  await page.goto("appels-ia/");
  const section = page.getByTestId("ordering");
  await expect(section).toContainText("Une question d'allergie va toujours à votre équipe.");
  await expect(section).toContainText("Il ne prend aucun numéro de carte");
  await expect(page.locator("main")).toContainText("Il n'envoie aucune commande dans votre caisse avant un essai réussi.");
});

for (const [path, link, url] of [
  ["./", "Voir comment", /\/appels-ia\/#commandes$/],
  ["en/", "See how", /\/en\/ai-calls\/#commandes$/],
] as const) {
  test(`${path} home: the AI calls block says order-taking is included and links to it`, async ({ page }) => {
    await page.goto(path);
    const addon = page.locator("[data-service=aiCalls]").getByTestId("service-addon");
    await expect(addon).toContainText(/Inclus|Included/);
    await addon.getByRole("link", { name: link }).click();
    await expect(page).toHaveURL(url);
    await expect(page.getByTestId("ordering").getByRole("heading", { level: 2 })).toBeInViewport();
  });
}

for (const path of ["appels-ia/#commandes", "en/ai-calls/#commandes", "appels-ia/#candidature"] as const) {
  test(`opening ${path} lands with the section at the top once the page has settled`, async ({ page }) => {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(800);
    const id = path.split("#")[1];
    const top = await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(0);
    expect(top).toBeLessThan(60);
  });
}
