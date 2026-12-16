import { expect, scrollThrough, setConsent, test } from "./fixtures";

test.describe("home page", () => {
  test.beforeEach(async ({ page }) => setConsent(page, "denied"));

  test("renders the french home with one h1, CTAs and no runtime errors", async ({ page, captured }) => {
    await page.goto("./");
    await expect(page).toHaveTitle(/RestoBoom/);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr-CA");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("link", { name: /Parlons de votre resto/ }).first()).toBeVisible();
    await scrollThrough(page);
    await expect(page.getByRole("heading", { name: "Les questions qu'on nous pose." })).toBeVisible();
    expect(captured.errors).toEqual([]);
  });

  test("every visitor sees the same headline, whatever their A/B bucket", async ({ page }) => {
    for (const bucket of ["a", "b"]) {
      await page.goto(`./?ab_hero=${bucket}`);
      await expect(page.locator("h1")).toHaveText("On filme votre plat vedette. On vérifie ce qui se vend.");
    }
  });

  test("A/B assignment is sticky across visits", async ({ page }) => {
    await page.goto("./");
    const first = await page.locator("html").getAttribute("data-ab-hero");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-ab-hero", first!);
  });

  test("SEO head: canonical, hreflang, OG, valid JSON-LD", async ({ page }) => {
    await page.goto("en/");
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute("href", "https://restoboom.com/en/");
    await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute("href", "https://restoboom.com/");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /og-en\.png$/);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.flatMap((b) => [JSON.parse(b)].flat().map((x: { "@type": string }) => x["@type"]));
    expect(types).toEqual(expect.arrayContaining(["Organization", "Service", "FAQPage"]));
  });

  test("favicon and OG assets resolve under the basePath from nested pages", async ({ page, request }) => {
    await page.goto("en/pricing/");
    const icon = await page.locator('link[rel=icon]').getAttribute("href");
    expect((await request.get(new URL(icon!, page.url()).toString())).status()).toBe(200);
    for (const p of ["og-fr.png", "og-en.png", "sitemap.xml", "llms.txt", "manifest.webmanifest"]) {
      expect((await request.get(p)).status(), p).toBe(200);
    }
  });

  test("content stays visible without JavaScript (crawlers, no-JS)", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("http://localhost:4173/restoboom-site/");
    await expect(page.getByRole("heading", { name: "Trois façons d'aller chercher plus de commandes." })).toBeVisible();
    await expect(page.getByTestId("mock-call-lines").locator("li")).toHaveCount(7);
    await ctx.close();
  });

  test("the hero's secondary button jumps to the three services on the same page", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("link", { name: "Voir les trois services" }).click();
    await expect(page).toHaveURL(/\/restoboom-site\/#services$/);
    await expect(page.getByRole("heading", { name: "Trois façons d'aller chercher plus de commandes." })).toBeInViewport();
  });
});

const SERVICE_LINKS = {
  fr: [
    ["Vidéo", /1\s195\s\$/, "Voir les forfaits vidéo", /\/tarifs\/$/],
    ["Appels IA", /297\s\$/, "Voir Appels IA", /\/appels-ia\/$/],
    ["Sur mesure", /Sur soumission/, "Voir Sur mesure", /\/sur-mesure\/$/],
  ],
  en: [
    ["Video", /\$1,195/, "See the video packages", /\/en\/pricing\/$/],
    ["AI calls", /\$297/, "See AI calls", /\/en\/ai-calls\/$/],
    ["Custom", /Quoted/, "See Custom", /\/en\/custom\/$/],
  ],
} as const;

for (const [locale, path] of [["fr", "./"], ["en", "en/"]] as const) {
  test(`${locale} home: three numbered services, each with its price and a link to its own page`, async ({ page }) => {
    await setConsent(page, "denied");
    const blocks = page.locator("[data-service]");
    for (const [i, [tag, price, link, url]] of SERVICE_LINKS[locale].entries()) {
      await page.goto(path);
      await expect(blocks).toHaveCount(3);
      const block = blocks.nth(i);
      await expect(block).toContainText(tag);
      await expect(block.getByTestId("service-price")).toContainText(price);
      await block.getByRole("link", { name: link }).click();
      await expect(page).toHaveURL(url);
    }
  });
}

test("the hero phone shows a 30-day video campaign as a message exchange, in plain text", async ({ page }) => {
  await setConsent(page, "denied");
  await page.goto("./");
  const phone = page.getByRole("figure", { name: /échange de messages/ });
  await expect(phone.locator(".bubble-in")).toHaveText([/Quel plat on met en vedette/]);
  await expect(phone.locator(".bubble-out")).toHaveText([/pizza du jeudi/, /Parfait/]);
  await expect(phone.getByTestId("order-ticket").locator("li")).toHaveText([/Plat vedette/, /Tournage chez vous/, /Bilan à 30\s?jours/]);
  await expect(phone).toContainText("sans promesse de ventes");
});

test("the English hero phone shows the same exchange in English", async ({ page }) => {
  await setConsent(page, "denied");
  await page.goto("./en/");
  const phone = page.getByRole("figure", { name: /message exchange/ });
  await expect(phone.getByTestId("order-ticket").locator("li")).toHaveText([/Featured dish/, /On-site shoot/, /30-day review/]);
  await expect(phone.locator(".bubble-out")).toHaveText([/Thursday pizza/, /Perfect/]);
});

test("the hero phone plays the messages once, in order", async ({ page }) => {
  await setConsent(page, "denied");
  await page.goto("./");
  const phone = page.getByRole("figure", { name: /échange de messages/ });
  const lines = phone.locator(".thread-step");
  await expect(lines).toHaveCount(5);
  await phone.scrollIntoViewIfNeeded();
  const delays = await lines.evaluateAll((els) => els.map((el) => parseFloat(getComputedStyle(el).animationDelay)));
  expect(delays).toEqual([...delays].sort((a, b) => a - b));
  await expect(lines.last()).toHaveCSS("opacity", "1", { timeout: 5_000 });
  await expect(phone.locator(".phone-screen")).toContainText("RestoBoom");
});

test("on a phone the messages wait below the fold until it is scrolled into view", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the phone is above the fold on desktop");
  await setConsent(page, "denied");
  await page.goto("./");
  const phone = page.locator("figure:has(.thread-step)");
  await expect(phone).toHaveAttribute("data-waiting");
  await page.waitForTimeout(3_500);
  await expect(phone.locator(".thread-step").first()).toHaveCSS("opacity", "0");
  await phone.scrollIntoViewIfNeeded();
  await expect(phone).not.toHaveAttribute("data-waiting", /.*/);
  await expect(phone.locator(".thread-step").last()).toHaveCSS("opacity", "1", { timeout: 5_000 });
});

test("with reduced motion every message is there from the first frame", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("http://localhost:4173/restoboom-site/");
  const opacities = await page.locator(".thread-step").evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
  expect(opacities).toEqual(["1", "1", "1", "1", "1"]);
  await ctx.close();
});

test("the proof band plays the Appels IA demo call and links to the full demo", async ({ page }) => {
  await setConsent(page, "denied");
  await page.goto("./");
  const demo = page.getByTestId("home-demo");
  await demo.scrollIntoViewIfNeeded();
  await expect(page.getByText("Pas de faux témoignages ici. Regardez plutôt un appel.")).toBeVisible();
  await demo.getByTestId("mock-call-play").click();
  await expect(demo.getByTestId("mock-call")).toHaveAttribute("data-phase", "playing");
  await expect(demo.getByTestId("mock-call-lines").locator("li").first()).toContainText("Pizzéria Boom");
  await demo.getByRole("link", { name: "Tout sur Appels IA" }).click();
  await expect(page).toHaveURL(/\/appels-ia\/#demo$/);
});

test("the header's Vidéo link still lands on the video service", async ({ page }) => {
  await setConsent(page, "denied");
  await page.goto("./#plateforme");
  await expect(page.locator("#plateforme")).toHaveAttribute("data-service", "video");
  await expect(page.locator("#plateforme")).toBeInViewport();
});

test("unknown routes get the branded 404", async ({ page }) => {
  const res = await page.goto("does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Cette page a changé d'adresse." })).toBeVisible();
  await page.getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page.locator("h1")).toHaveCount(1);
});
