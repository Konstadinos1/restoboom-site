import { expect, scrollThrough, setConsent, test } from "./fixtures";

test.describe("home page", () => {
  test.beforeEach(async ({ page }) => setConsent(page, "denied"));

  test("renders the french home with one h1, CTAs and no runtime errors", async ({ page, captured }) => {
    await page.goto("./");
    await expect(page).toHaveTitle(/RestoBoom/);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr-CA");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("link", { name: /Parlons de votre pizzeria/ }).first()).toBeVisible();
    await scrollThrough(page);
    await expect(page.getByRole("heading", { name: "Les questions qu'on nous pose." })).toBeVisible();
    expect(captured.errors).toEqual([]);
  });

  test("every visitor sees the same headline, whatever their A/B bucket", async ({ page }) => {
    for (const bucket of ["a", "b"]) {
      await page.goto(`./?ab_hero=${bucket}`);
      await expect(page.locator("h1")).toHaveText("Du contenu qui donne envie de commander.");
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
    await expect(page.getByRole("heading", { name: "Du plan au rapport, on s'occupe de vos vidéos." })).toBeVisible();
    await ctx.close();
  });

  test("the hero's secondary button jumps to the prices on the same page", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("link", { name: "Voir les forfaits" }).click();
    await expect(page).toHaveURL(/\/restoboom-site\/#tarifs$/);
    await expect(page.getByRole("heading", { name: "Deux forfaits. Une soumission pour votre pizzeria." })).toBeInViewport();
  });
});

test("the hero thread plays in order: missed call, text, reply, confirmation", async ({ page }) => {
  await setConsent(page, "denied");
  await page.goto("./");
  const phone = page.getByRole("figure", { name: "Exemple d'échange pour approuver un clip" });
  const lines = phone.locator(".thread-step");
  await expect(lines).toHaveCount(5);
  await phone.scrollIntoViewIfNeeded();
  const delays = await lines.evaluateAll((els) => els.map((el) => parseFloat(getComputedStyle(el).animationDelay)));
  expect(delays).toEqual([...delays].sort((a, b) => a - b));
  await expect(lines.last()).toHaveCSS("opacity", "1", { timeout: 5_000 });
  await expect(phone).toContainText("Rien ne sort sans votre OK.");
  await expect(phone.getByText("Exemple illustratif, pas un client réel")).toBeVisible();
});

test("on a phone the thread waits below the fold until it is scrolled into view", async ({ page, isMobile }) => {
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

test("with reduced motion the whole thread is there from the first frame", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("http://localhost:4173/restoboom-site/");
  const opacities = await page.locator(".thread-step").evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
  expect(opacities).toEqual(["1", "1", "1", "1", "1"]);
  await ctx.close();
});

test("unknown routes get the branded 404", async ({ page }) => {
  const res = await page.goto("does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Cette page a changé d'adresse." })).toBeVisible();
  await page.getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page.locator("h1")).toHaveCount(1);
});
