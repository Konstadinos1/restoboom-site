import AxeBuilder from "@axe-core/playwright";
import type { Page, Route } from "@playwright/test";
import { expect, test } from "./fixtures";

/** build:e2e's lead endpoint with the admin function's name (lib/admin/api.ts). */
const ADMIN = "https://lead.e2e.invalid/functions/v1/restoboom-admin";
const PASSWORD = "correct-horse-battery";
const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, PATCH, OPTIONS", "access-control-expose-headers": "content-disposition" };

type Lead = Record<string, unknown> & { id: string; status: string };
const lead = (id: string, restaurant: string, status: string, created_at: string): Lead => ({
  id, created_at, name: "Julie Tremblay", email: `julie@${restaurant.toLowerCase().replace(/\W+/g, "")}.ca`, restaurant, phone: "+14505550199",
  locations: "2-5", website_url: "https://resto.ca", locale: "fr", source: "marketing-site", utm_source: "facebook", utm_medium: null,
  utm_campaign: null, pilot_weekly_calls: null, pilot_ordering_system: null, status, status_updated_at: null,
});

type Admin = { leads: Lead[]; patches: { id: string; body: unknown }[]; failPatch: boolean; expireLeads: boolean; configured: boolean; failures: number };

/** Fake restoboom-admin: same routes and answers as supabase/functions/restoboom-admin/handler.ts. */
async function mockAdmin(page: Page, init: Partial<Admin> = {}): Promise<Admin> {
  const admin: Admin = { leads: [lead("a1", "Resto du Coin", "new", "2026-12-09T20:30:00Z"), lead("b2", "Casse-Croûte Ti-Jean", "contacted", "2026-12-08T16:05:00Z")], patches: [], failPatch: false, expireLeads: false, configured: true, failures: 0, ...init };
  const json = (route: Route, status: number, body: unknown) => route.fulfill({ status, headers: CORS, contentType: "application/json", body: JSON.stringify(body) });
  await page.route(`${ADMIN}/**`, async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname.replace("/functions/v1/restoboom-admin", "");
    if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: CORS });
    if (!admin.configured) return json(route, 503, { error: "not_configured" });
    if (path === "/login") {
      if (req.postDataJSON().password === PASSWORD) return json(route, 200, { token: "tok.sig", expiresAt: new Date(Date.now() + 8 * 3600_000).toISOString() });
      admin.failures += 1;
      return admin.failures >= 5 ? json(route, 429, { error: "locked", retryAfterSeconds: 1800 }) : json(route, 401, { error: "wrong_password", attemptsRemaining: 5 - admin.failures });
    }
    if (req.headers().authorization !== "Bearer tok.sig" || (admin.expireLeads && path === "/leads")) return json(route, 401, { error: "unauthorized" });
    if (path === "/leads") return json(route, 200, { leads: admin.leads });
    if (path === "/export.csv") return route.fulfill({ status: 200, headers: { ...CORS, "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="restoboom-diagnostics-2026-12-09.csv"' }, body: "﻿Date,Statut\r\n" });
    const id = path.split("/")[2];
    admin.patches.push({ id, body: req.postDataJSON() });
    if (admin.failPatch) return json(route, 500, { error: "server" });
    const row = admin.leads.find((l) => l.id === id)!;
    Object.assign(row, req.postDataJSON(), { status_updated_at: new Date().toISOString() });
    return json(route, 200, { lead: row });
  });
  return admin;
}

async function logIn(page: Page): Promise<void> {
  await page.goto("admin/");
  await page.getByLabel("Mot de passe").fill(PASSWORD);
  await page.getByRole("button", { name: "Se connecter" }).click();
  await expect(page.getByRole("heading", { name: "Demandes de diagnostic" })).toBeVisible();
  // The button reads "Chargement…" until the first list arrives; tests that change the fake afterwards need it settled.
  await expect(page.getByRole("button", { name: "Actualiser" })).toBeEnabled();
}

test("the admin page is never indexed or listed", async ({ page, request }) => {
  await mockAdmin(page);
  await page.goto("admin/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect(await (await request.get("robots.txt")).text()).toContain("Disallow: /admin/");
  expect(await (await request.get("sitemap.xml")).text()).not.toContain("/admin");
});

test("wrong passwords count down, then the lock is explained", async ({ page }) => {
  await mockAdmin(page, { failures: 2 });
  await page.goto("admin/");
  await page.getByLabel("Mot de passe").fill("nope");
  await page.getByRole("button", { name: "Se connecter" }).click();
  await expect(page.getByTestId("admin-login-error")).toHaveText("Mot de passe incorrect. Encore 2 essais avant un blocage de 30 minutes.");
  await expect(page.getByLabel("Mot de passe")).toHaveValue("");
  for (const _ of [1, 2]) {
    await page.getByLabel("Mot de passe").fill("nope");
    await page.getByRole("button", { name: "Se connecter" }).click();
  }
  await expect(page.getByTestId("admin-login-error")).toHaveText("Trop d'essais. Réessayez dans 30 minutes.");
  await expect(page.getByLabel("Mot de passe")).toHaveValue("");
});

test("says so when the admin password isn't set yet", async ({ page }) => {
  await mockAdmin(page, { configured: false });
  await page.goto("admin/");
  await page.getByLabel("Mot de passe").fill(PASSWORD);
  await page.getByRole("button", { name: "Se connecter" }).click();
  await expect(page.getByTestId("admin-login-error")).toContainText("pas encore activée");
});

test("lists requests newest first, filters by status, and survives a reload", async ({ page, captured }) => {
  await mockAdmin(page);
  await logIn(page);
  await expect(page.getByTestId("admin-count")).toHaveText("2 demandes au total");
  const cards = page.getByTestId("admin-lead");
  await expect(cards.first()).toContainText("Resto du Coin");
  await expect(cards.first()).toContainText("09/12/2026 15:30");
  await expect(cards.first()).toContainText("(450) 555-0199");
  await page.getByRole("button", { name: "Contacté (1)" }).click();
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Casse-Croûte Ti-Jean");
  await page.getByRole("button", { name: "Client (0)" }).click();
  await expect(page.getByTestId("admin-empty")).toHaveText("Aucune demande au statut « Client ».");
  await page.reload();
  await expect(page.getByRole("heading", { name: "Demandes de diagnostic" })).toBeVisible();
  expect(captured.errors).toEqual([]);
});

test("changes a status, and rolls back with a message when saving fails", async ({ page }) => {
  const admin = await mockAdmin(page);
  await logIn(page);
  await page.getByLabel("Statut de Resto du Coin").selectOption("client");
  await expect(page.getByTestId("admin-notice")).toHaveText("Statut enregistré.");
  expect(admin.patches).toEqual([{ id: "a1", body: { status: "client" } }]);
  await expect(page.getByRole("button", { name: "Client (1)" })).toBeVisible();
  admin.failPatch = true;
  await page.getByLabel("Statut de Resto du Coin").selectOption("not_interested");
  await expect(page.getByTestId("admin-notice")).toHaveText("Le statut n'a pas été enregistré. Réessayez.");
  await expect(page.getByLabel("Statut de Resto du Coin")).toHaveValue("client");
});

test("exports the CSV with the server's file name", async ({ page }) => {
  await mockAdmin(page);
  await logIn(page);
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Exporter en CSV" }).click()]);
  expect(download.suggestedFilename()).toBe("restoboom-diagnostics-2026-12-09.csv");
});

test("an expired session sends the owner back to the login", async ({ page }) => {
  const admin = await mockAdmin(page);
  await logIn(page);
  admin.expireLeads = true;
  await page.getByRole("button", { name: "Actualiser" }).click();
  await expect(page.getByText("Session expirée. Reconnectez-vous.")).toBeVisible();
  await expect(page.getByLabel("Mot de passe")).toBeVisible();
});

test("logout clears the session", async ({ page }) => {
  await mockAdmin(page);
  await logIn(page);
  await page.getByRole("button", { name: "Se déconnecter" }).click();
  await expect(page.getByText("Vous êtes déconnecté.")).toBeVisible();
  await page.reload();
  await expect(page.getByLabel("Mot de passe")).toBeVisible();
});

test("login and dashboard pass axe WCAG 2.2 AA", async ({ page }) => {
  await mockAdmin(page);
  await page.goto("admin/");
  const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
  await logIn(page);
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
});

test("no blue in the admin either: login and dashboard use only red and warm neutrals", async ({ page }) => {
  await mockAdmin(page);
  const blueColours = () =>
    page.evaluate(() => {
      const found = new Set<string>();
      for (const el of document.querySelectorAll("body *")) {
        const s = getComputedStyle(el);
        for (const value of [s.color, s.backgroundColor, s.borderTopColor]) {
          const m = value.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/);
          if (m && m[4] !== "0" && Number(m[3]) > Number(m[1]) + 8) found.add(`${el.tagName} ${value}`);
        }
      }
      return [...found];
    });
  await page.goto("admin/");
  expect(await blueColours()).toEqual([]);
  await logIn(page);
  expect(await blueColours()).toEqual([]);
});

test("a pilot application shows its badge and the two pilot answers; a diagnostic request doesn't", async ({ page }) => {
  const pilot = { ...lead("p3", "Pizzeria Test", "new", "2026-12-14T15:00:00Z"), source: "appels-ia-pilot", locations: "6+", pilot_weekly_calls: "300-700", pilot_ordering_system: "Caisse et téléphone" };
  await mockAdmin(page, { leads: [pilot, lead("a1", "Resto du Coin", "new", "2026-12-09T20:30:00Z")] });
  await logIn(page);
  const cards = page.getByTestId("admin-lead");
  await expect(cards.nth(0).getByTestId("admin-pilot-badge")).toHaveText("Candidature pilote Appels IA");
  await expect(cards.nth(0)).toContainText("Appels par semaine300 à 700");
  await expect(cards.nth(0)).toContainText("Système de commandeCaisse et téléphone");
  await expect(cards.nth(1).getByTestId("admin-pilot-badge")).toHaveCount(0);
  await expect(cards.nth(1)).not.toContainText("Appels par semaine");
  await page.screenshot({ path: "evidence/appels-ia/admin-pilot-card.png", fullPage: true }).catch(() => undefined);
});
