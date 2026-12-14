/**
 * End-to-end tests for the lead handler against a local fake of Supabase's REST API
 * (PostgREST): real supabase-js client, real HTTP, no network beyond localhost.
 * Run: deno test --allow-env --allow-net supabase/functions/diagnostic-lead/
 */
import { assert, assertEquals } from "jsr:@std/assert@1";
import { handleLeadRequest, hashIp } from "./handler.ts";

const ORIGIN = "https://konstadinos1.github.io";
type Row = Record<string, unknown>;
type Fake = { rows: Row[]; webhooks: unknown[]; emails: { auth: string | null; body: Row }[]; emailStatus: number; failInsert: boolean; url: string; close: () => Promise<void> };

/** Minimal PostgREST: HEAD count (Content-Range) + POST insert, plus a webhook sink. */
function startFakeSupabase(): Fake {
  const fake = { rows: [] as Row[], webhooks: [] as unknown[], emails: [], emailStatus: 200, failInsert: false } as unknown as Fake;
  const server = Deno.serve({ port: 0, onListen: () => {} }, async (req) => {
    const url = new URL(req.url);
    if (url.pathname === "/emails") {
      fake.emails.push({ auth: req.headers.get("authorization"), body: await req.json() });
      return Response.json({ id: "email_1" }, { status: fake.emailStatus });
    }
    if (url.pathname === "/webhook") {
      fake.webhooks.push(await req.json());
      return new Response(null, { status: 204 });
    }
    if (req.method === "HEAD") {
      const ip = url.searchParams.get("ip_hash")?.replace(/^eq\./, "");
      const n = fake.rows.filter((r) => r.ip_hash === ip).length;
      return new Response(null, { status: 200, headers: { "content-range": `*/${n}` } });
    }
    if (req.method === "POST") {
      if (fake.failInsert) return Response.json({ message: "db down", code: "XX000" }, { status: 500 });
      const body = await req.json();
      fake.rows.push(...(Array.isArray(body) ? body : [body]));
      return new Response(null, { status: 201 });
    }
    return new Response("unexpected", { status: 400 });
  });
  fake.url = `http://localhost:${server.addr.port}`;
  fake.close = () => server.shutdown();
  return fake;
}

function setEnv(fake: Fake): void {
  Deno.env.set("SUPABASE_URL", fake.url);
  Deno.env.set("SUPABASE_SERVICE_ROLE_KEY", "test-service-role");
  Deno.env.set("ALLOWED_ORIGINS", ORIGIN);
  Deno.env.set("IP_HASH_SALT", "pepper");
  Deno.env.set("LEAD_WEBHOOK_URL", `${fake.url}/webhook`);
}

const validLead = { name: "Julie Tremblay", email: "Julie@Resto.ca", restaurant: "Resto du Coin", phone: "(450) 555-0199", locale: "fr", consent: true, utm_source: "google" };

function post(body: unknown, ip = "203.0.113.7", origin = ORIGIN): Request {
  return new Request("http://fn.local/diagnostic-lead", {
    method: "POST",
    headers: { origin, "content-type": "application/json", "x-forwarded-for": `${ip}, 10.0.0.1` },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

Deno.test("diagnostic-lead handler", async (t) => {
  const fake = startFakeSupabase();
  setEnv(fake);
  try {
    await t.step("answers the CORS preflight for the allowed origin", async () => {
      const res = await handleLeadRequest(new Request("http://fn.local/", { method: "OPTIONS", headers: { origin: ORIGIN } }));
      assertEquals(res.status, 204);
      assertEquals(res.headers.get("access-control-allow-origin"), ORIGIN);
      assertEquals(res.headers.get("access-control-allow-headers"), "content-type");
    });

    await t.step("rejects other methods, foreign origins and malformed JSON", async () => {
      assertEquals((await handleLeadRequest(new Request("http://fn.local/", { method: "GET" }))).status, 405);
      assertEquals((await handleLeadRequest(post(validLead, "1.1.1.1", "https://evil.example"))).status, 403);
      assertEquals((await handleLeadRequest(post("{not json"))).status, 400);
      assertEquals((await handleLeadRequest(post("x".repeat(9000)))).status, 413);
    });

    await t.step("rejects invalid leads and a filled honeypot with 422, storing nothing", async () => {
      const bad = await handleLeadRequest(post({ ...validLead, email: "julie@", consent: false }));
      assertEquals(bad.status, 422);
      assertEquals((await bad.json()).issues.sort(), ["consent", "email"]);
      assertEquals((await handleLeadRequest(post({ ...validLead, company_website: "spam.example" }))).status, 422);
      assertEquals(fake.rows.length, 0);
    });

    await t.step("stores a valid lead with a hashed IP only, and notifies the webhook", async () => {
      const res = await handleLeadRequest(post(validLead));
      assertEquals(res.status, 201);
      assertEquals(fake.rows.length, 1);
      const row = fake.rows[0];
      assertEquals(row.email, "julie@resto.ca");
      assertEquals(row.phone, "+14505550199");
      assertEquals(row.ip_hash, await hashIp("203.0.113.7"));
      assert(!JSON.stringify(row).includes("203.0.113.7"), "raw IP must never be stored");
      assert(!("consent" in row) && !("company_website" in row), "form-only fields are not columns");
      assert(typeof row.consent_at === "string");
      assertEquals(fake.webhooks.length, 1);
    });

    await t.step("stores the payload the browser form sends, with null for empty optional fields", async () => {
      const fromForm = { ...validLead, phone: null, website_url: null, locations: null, utm_source: null, utm_medium: null, utm_campaign: null, ab_variant: "a", source: "marketing-site" };
      const res = await handleLeadRequest(post(fromForm, "192.0.2.90"));
      assertEquals(res.status, 201, await res.clone().text());
      assertEquals(fake.rows.at(-1)?.website_url, null);
      fake.rows.pop();
    });

    await t.step("rate-limits the 6th lead from the same IP within the hour", async () => {
      for (let i = 0; i < 4; i++) assertEquals((await handleLeadRequest(post(validLead))).status, 201);
      assertEquals((await handleLeadRequest(post(validLead))).status, 429);
      assertEquals((await handleLeadRequest(post(validLead, "198.51.100.9"))).status, 201, "other IPs are unaffected");
    });

    await t.step("returns 500 (not a crash) when the insert fails", async () => {
      fake.failInsert = true;
      assertEquals((await handleLeadRequest(post(validLead, "192.0.2.44"))).status, 500);
      fake.failInsert = false;
    });

    await t.step("accepts the restoboom.com site with no ALLOWED_ORIGINS secret set", async () => {
      Deno.env.delete("ALLOWED_ORIGINS");
      try {
        const res = await handleLeadRequest(post(validLead, "192.0.2.80", "https://restoboom.com"));
        assertEquals(res.status, 201);
        assertEquals(res.headers.get("access-control-allow-origin"), "https://restoboom.com");
        assertEquals((await handleLeadRequest(post(validLead, "192.0.2.81", "https://evil.example"))).status, 403);
      } finally {
        Deno.env.set("ALLOWED_ORIGINS", ORIGIN);
      }
    });

    await t.step("emails the owner a French alert for each new lead, reply-to the lead", async () => {
      Deno.env.set("RESEND_API_KEY", "re_test_key");
      Deno.env.set("LEAD_ALERT_TO", "owner@example.com");
      Deno.env.set("RESEND_API_URL", `${fake.url}/emails`);
      try {
        const before = fake.emails.length;
        const res = await handleLeadRequest(post({ ...validLead, restaurant: "Chez <Paul>", locations: "2-5" }, "192.0.2.150"));
        assertEquals(res.status, 201);
        assertEquals(fake.emails.length, before + 1);
        const { auth, body } = fake.emails.at(-1)!;
        assertEquals(auth, "Bearer re_test_key");
        assertEquals([body.to, body.reply_to, body.from], [["owner@example.com"], "julie@resto.ca", "RestoBoom <onboarding@resend.dev>"]);
        assertEquals(body.subject, "Nouveau diagnostic : Chez <Paul>");
        assert(String(body.text).includes("Adresses : 2 à 5 adresses") && String(body.text).includes("https://restoboom.com/admin/"));
        assert(/Reçue le : \d{2}\/\d{2}\/\d{4} \d{2}:\d{2}/.test(String(body.text)), "DD/MM/YYYY date");
        assert(String(body.html).includes("Chez &lt;Paul&gt;") && !String(body.html).includes("<Paul>"), "HTML escaped");
      } finally {
        for (const k of ["RESEND_API_KEY", "LEAD_ALERT_TO", "RESEND_API_URL"]) Deno.env.delete(k);
      }
    });

    await t.step("a diagnostic request inserts no pilot columns, so it works before the pilot migration", async () => {
      const before = fake.rows.length;
      assertEquals((await handleLeadRequest(post(validLead, "192.0.2.160"))).status, 201);
      const row = fake.rows[before];
      assert(!("pilot_weekly_calls" in row) && !("pilot_ordering_system" in row), "no pilot keys on a diagnostic row");
    });

    await t.step("stores a pilot application's answers and alerts the owner with them", async () => {
      Deno.env.set("RESEND_API_KEY", "re_test_key");
      Deno.env.set("LEAD_ALERT_TO", "owner@example.com");
      Deno.env.set("RESEND_API_URL", `${fake.url}/emails`);
      try {
        const before = fake.rows.length;
        const pilot = { ...validLead, source: "appels-ia-pilot", locations: "6+", pilot_weekly_calls: "300-700", pilot_ordering_system: "Caisse et papier" };
        assertEquals((await handleLeadRequest(post(pilot, "192.0.2.161"))).status, 201);
        assertEquals([fake.rows[before].source, fake.rows[before].pilot_weekly_calls, fake.rows[before].pilot_ordering_system], ["appels-ia-pilot", "300-700", "Caisse et papier"]);
        const { body } = fake.emails.at(-1)!;
        assertEquals(body.subject, "Pilote Appels IA : Resto du Coin");
        assert(String(body.text).includes("Appels par semaine : 300 à 700") && String(body.text).includes("Système de commande : Caisse et papier"));
      } finally {
        for (const k of ["RESEND_API_KEY", "LEAD_ALERT_TO", "RESEND_API_URL"]) Deno.env.delete(k);
      }
    });

    await t.step("a refused or unreachable alert still saves the lead (201)", async () => {
      Deno.env.set("RESEND_API_KEY", "re_test_key");
      Deno.env.set("LEAD_ALERT_TO", "owner@example.com");
      try {
        fake.emailStatus = 500;
        Deno.env.set("RESEND_API_URL", `${fake.url}/emails`);
        const rows = fake.rows.length;
        assertEquals((await handleLeadRequest(post(validLead, "192.0.2.151"))).status, 201);
        Deno.env.set("RESEND_API_URL", "http://127.0.0.1:9/emails");
        assertEquals((await handleLeadRequest(post(validLead, "192.0.2.152"))).status, 201);
        assertEquals(fake.rows.length, rows + 2);
      } finally {
        fake.emailStatus = 200;
        for (const k of ["RESEND_API_KEY", "LEAD_ALERT_TO", "RESEND_API_URL"]) Deno.env.delete(k);
      }
    });

    await t.step("sends no alert until both secrets are set", async () => {
      const before = fake.emails.length;
      Deno.env.set("RESEND_API_URL", `${fake.url}/emails`);
      Deno.env.set("RESEND_API_KEY", "re_test_key");
      try {
        assertEquals((await handleLeadRequest(post(validLead, "192.0.2.153"))).status, 201);
        assertEquals(fake.emails.length, before);
      } finally {
        for (const k of ["RESEND_API_KEY", "RESEND_API_URL"]) Deno.env.delete(k);
      }
    });

    await t.step("keys the IP hash with the service-role key when no IP_HASH_SALT is set", async () => {
      Deno.env.delete("IP_HASH_SALT");
      try {
        // sha256("test-service-role:203.0.113.7"), computed with sha256sum: an unsalted hash of an IPv4 address is reversible.
        assertEquals(await hashIp("203.0.113.7"), "7d8cd422cf9481c6cf5133a880c7a665e1de4958f855ff21285dc7f9e843fb3a");
      } finally {
        Deno.env.set("IP_HASH_SALT", "pepper");
      }
    });
  } finally {
    await fake.close();
  }
});
