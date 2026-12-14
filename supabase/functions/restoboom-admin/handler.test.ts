/**
 * restoboom-admin against a local fake of Supabase's REST API: real supabase-js, real HTTP,
 * the lockout implemented like the admin_login_* SQL functions.
 * Run: deno test --allow-env --allow-net supabase/functions/restoboom-admin/
 */
import { assert, assertEquals, assertMatch } from "jsr:@std/assert@1";
import { handleAdminRequest, LOGIN_MAX_FAILURES } from "./handler.ts";
import { createSessionToken, readAdminSecrets } from "./session.ts";

const ORIGIN = "https://restoboom.com";
const PASSWORD = "correct-horse-battery";
type Row = Record<string, unknown>;
type Lock = { failed: number; lockedUntil: string | null };
type Fake = { rows: Row[]; locks: Map<string, Lock>; failRpc: boolean; url: string; close: () => Promise<void> };

const lead = (id: string, created_at: string, extra: Row = {}): Row => ({
  id, created_at, name: "Julie Tremblay", email: "julie@resto.ca", restaurant: "Resto du Coin", phone: "+14505550199",
  locations: "2-5", website_url: null, locale: "fr", source: "marketing-site", utm_source: null, utm_medium: null,
  utm_campaign: null, pilot_weekly_calls: null, pilot_ordering_system: null, status: "new", status_updated_at: null, ip_hash: "secret-hash", ...extra,
});

function rpc(fake: Fake, name: string, args: Row): Response {
  if (fake.failRpc) return Response.json({ message: "db down", code: "XX000" }, { status: 500 });
  const key = String(args.p_client_key);
  const lock = fake.locks.get(key) ?? { failed: 0, lockedUntil: null };
  if (name === "admin_login_lock_status") return Response.json(lock.lockedUntil);
  if (name === "admin_login_clear") return fake.locks.delete(key), new Response(null, { status: 204 });
  lock.failed += 1;
  if (lock.failed >= Number(args.p_max_failures)) lock.lockedUntil = new Date(Date.now() + 1_800_000).toISOString();
  fake.locks.set(key, lock);
  return Response.json([{ failed_count: lock.failed, locked_until: lock.lockedUntil }]);
}

/** Minimal PostgREST: RPCs, GET select (ordered), PATCH by id. Strips columns not selected. */
function startFakeSupabase(): Fake {
  const fake = { rows: [], locks: new Map(), failRpc: false } as unknown as Fake;
  const server = Deno.serve({ port: 0, onListen: () => {} }, async (req) => {
    const url = new URL(req.url);
    const pick = (r: Row) => Object.fromEntries((url.searchParams.get("select") ?? "").split(",").map((c) => [c, r[c]]));
    if (url.pathname.startsWith("/rest/v1/rpc/")) return rpc(fake, url.pathname.split("/").pop()!, await req.json());
    if (req.method === "GET") return Response.json([...fake.rows].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).map(pick));
    if (req.method === "PATCH") {
      const id = url.searchParams.get("id")?.replace(/^eq\./, "");
      const row = fake.rows.find((r) => r.id === id);
      if (row) Object.assign(row, await req.json());
      // .maybeSingle() on a write asks PostgREST for one object; zero rows is a 406 PGRST116.
      if (!(req.headers.get("accept") ?? "").includes("vnd.pgrst.object")) return Response.json(row ? [pick(row)] : []);
      return row ? Response.json(pick(row)) : Response.json({ code: "PGRST116", details: "The result contains 0 rows", hint: null, message: "JSON object requested, multiple (or no) rows returned" }, { status: 406 });
    }
    return new Response("unexpected", { status: 400 });
  });
  fake.url = `http://localhost:${server.addr.port}`;
  fake.close = () => server.shutdown();
  return fake;
}

function call(method: string, path: string, opts: { body?: unknown; token?: string; ip?: string; origin?: string } = {}): Promise<Response> {
  const headers: Record<string, string> = { origin: opts.origin ?? ORIGIN, "x-forwarded-for": `${opts.ip ?? "203.0.113.9"}, 10.0.0.1` };
  if (opts.token) headers.authorization = `Bearer ${opts.token}`;
  if (opts.body !== undefined) headers["content-type"] = "application/json";
  const body = opts.body === undefined ? undefined : JSON.stringify(opts.body);
  return handleAdminRequest(new Request(`http://fn.local/functions/v1/restoboom-admin${path}`, { method, headers, body }));
}

async function login(ip = "203.0.113.9"): Promise<string> {
  const res = await call("POST", "/login", { body: { password: PASSWORD }, ip });
  assertEquals(res.status, 200);
  return (await res.json()).token;
}

Deno.test("restoboom-admin", async (t) => {
  const fake = startFakeSupabase();
  Deno.env.set("SUPABASE_URL", fake.url);
  Deno.env.set("SUPABASE_SERVICE_ROLE_KEY", "test-service-role");
  Deno.env.delete("ADMIN_ALLOWED_ORIGINS");
  const ID_A = "11111111-1111-4111-8111-111111111111";
  const ID_B = "22222222-2222-4222-8222-222222222222";

  await t.step("answers 503 not_configured until a 12+ character password is set", async () => {
    Deno.env.delete("RESTOBOOM_ADMIN_PASSWORD");
    assertEquals((await call("POST", "/login", { body: { password: "x" } })).status, 503);
    Deno.env.set("RESTOBOOM_ADMIN_PASSWORD", "too-short");
    assertEquals(await (await call("GET", "/leads")).json(), { error: "not_configured" });
    Deno.env.set("RESTOBOOM_ADMIN_PASSWORD", PASSWORD);
  });

  await t.step("rejects other origins and answers CORS preflight for restoboom.com", async () => {
    assertEquals((await call("POST", "/login", { body: { password: PASSWORD }, origin: "https://evil.example" })).status, 403);
    const pre = await handleAdminRequest(new Request("http://fn.local/restoboom-admin/leads", { method: "OPTIONS", headers: { origin: ORIGIN } }));
    assertEquals(pre.status, 204);
    assertEquals(pre.headers.get("access-control-allow-origin"), ORIGIN);
    assertMatch(pre.headers.get("access-control-allow-headers") ?? "", /authorization/);
  });

  await t.step("every data route needs a valid session", async () => {
    for (const [m, p] of [["GET", "/leads"], ["GET", "/export.csv"], ["PATCH", `/leads/${ID_A}`]]) {
      assertEquals((await call(m, p, { body: m === "PATCH" ? { status: "client" } : undefined })).status, 401);
      assertEquals((await call(m, p, { token: "forged.token", body: m === "PATCH" ? { status: "client" } : undefined })).status, 401);
    }
  });

  await t.step("wrong passwords count down, then lock even the right password for 30 min", async () => {
    const ip = "198.51.100.4";
    for (let i = 1; i < LOGIN_MAX_FAILURES; i += 1) {
      const res = await call("POST", "/login", { body: { password: "nope" }, ip });
      assertEquals([res.status, (await res.json()).attemptsRemaining], [401, LOGIN_MAX_FAILURES - i]);
    }
    const fifth = await call("POST", "/login", { body: { password: "nope" }, ip });
    assertEquals(fifth.status, 429);
    assert((await fifth.json()).retryAfterSeconds > 1700);
    assertEquals((await call("POST", "/login", { body: { password: PASSWORD }, ip })).status, 429);
    assertEquals((await call("POST", "/login", { body: { password: PASSWORD }, ip: "192.0.2.1" })).status, 200);
  });

  await t.step("a success clears earlier failures", async () => {
    const ip = "198.51.100.77";
    await call("POST", "/login", { body: { password: "nope" }, ip });
    await login(ip);
    const res = await call("POST", "/login", { body: { password: "nope" }, ip });
    assertEquals((await res.json()).attemptsRemaining, LOGIN_MAX_FAILURES - 1);
  });

  await t.step("fails closed (503) when the lockout store is down", async () => {
    fake.failRpc = true;
    assertEquals((await call("POST", "/login", { body: { password: PASSWORD } })).status, 503);
    fake.failRpc = false;
  });

  await t.step("lists leads newest first, without ip_hash", async () => {
    fake.rows.push(lead(ID_A, "2026-12-01T15:00:00Z"), lead(ID_B, "2026-12-09T20:30:00Z", { name: "=HYPERLINK(\"x\")", restaurant: "Chez \"Paul\", Laval" }));
    const res = await call("GET", "/leads", { token: await login() });
    const { leads } = await res.json();
    assertEquals(leads.map((l: Row) => l.id), [ID_B, ID_A]);
    assertEquals("ip_hash" in leads[0], false);
    assertEquals(res.headers.get("cache-control"), "no-store");
  });

  await t.step("changes a status, stamps the time, refuses unknown statuses and ids", async () => {
    const token = await login();
    const ok = await call("PATCH", `/leads/${ID_A}`, { token, body: { status: "contacted" } });
    const { lead: updated } = await ok.json();
    assertEquals([ok.status, updated.status], [200, "contacted"]);
    assert(typeof updated.status_updated_at === "string");
    assertEquals((await call("PATCH", `/leads/${ID_A}`, { token, body: { status: "won" } })).status, 422);
    assertEquals((await call("PATCH", "/leads/not-a-uuid", { token, body: { status: "client" } })).status, 404);
    assertEquals((await call("PATCH", "/leads/33333333-3333-4333-8333-333333333333", { token, body: { status: "client" } })).status, 404);
  });

  await t.step("exports a CSV Excel opens with accents, escaped quotes and no formulas", async () => {
    const res = await call("GET", "/export.csv", { token: await login() });
    assertEquals(res.headers.get("content-type"), "text/csv; charset=utf-8");
    assertMatch(res.headers.get("content-disposition") ?? "", /attachment; filename="restoboom-diagnostics-\d{4}-\d{2}-\d{2}\.csv"/);
    const bytes = new Uint8Array(await res.arrayBuffer());
    assertEquals([...bytes.slice(0, 3)], [0xef, 0xbb, 0xbf]);
    const lines = new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes).slice(1).split("\r\n");
    assertEquals(lines[0], "Date,Statut,Nom,Restaurant,Courriel,Téléphone,Adresses,Site ou fiche Google,Langue,Source,utm_source,utm_medium,utm_campaign,Appels par semaine (pilote),Système de commande (pilote)");
    assertEquals(lines[1].split(",").slice(0, 3), ["2026-12-09 15:30", "Nouveau", "\"'=HYPERLINK(\"\"x\"\")\""]);
    assertMatch(lines[1], /"Chez ""Paul"", Laval"/);
    assertMatch(lines[2], /^2026-12-01 10:00,Contacté,Julie Tremblay,/);
  });

  await t.step("a token expires after 8 h and dies when the password changes", async () => {
    const secrets = readAdminSecrets(Deno.env)!;
    const old = await createSessionToken(secrets, Date.now() - 8 * 3_600_000 - 1_000);
    assertEquals((await call("GET", "/leads", { token: old.token })).status, 401);
    const token = await login();
    Deno.env.set("RESTOBOOM_ADMIN_PASSWORD", "a-brand-new-password");
    assertEquals((await call("GET", "/leads", { token })).status, 401);
    Deno.env.set("RESTOBOOM_ADMIN_PASSWORD", PASSWORD);
  });

  await t.step("unknown routes are 404, bad login bodies 400", async () => {
    assertEquals((await call("GET", "/nope", { token: await login() })).status, 404);
    assertEquals((await call("POST", "/login", { body: { password: 42 } })).status, 400);
  });

  await fake.close();
});
