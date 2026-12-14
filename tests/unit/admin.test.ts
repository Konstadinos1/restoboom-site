import { afterEach, describe, expect, it, vi } from "vitest";
import { csvCell, formatCsvDate, isLeadStatus, leadsToCsv, type AdminLead } from "@/supabase/functions/_shared/admin-contract";
import { AdminSessionExpiredError, adminLogin, downloadLeadsCsv, fetchLeads, loginMessage, resolveAdminEndpoint, updateLeadStatus } from "@/lib/admin/api";
import { clearAdminSession, loadAdminSession, saveAdminSession } from "@/lib/admin/session";
import { countByStatus, filterLeads, formatAdminDate, formatAdminPhone, formatLocations, formatWeeklyCalls, isPilotLead } from "@/lib/admin/format";

const EP = "https://abc.supabase.co/functions/v1/restoboom-admin";
const lead = (over: Partial<AdminLead> = {}): AdminLead => ({
  id: "11111111-1111-4111-8111-111111111111", created_at: "2026-12-09T20:30:00Z", name: "Julie", email: "julie@resto.ca", restaurant: "Resto du Coin",
  phone: "+14505550199", locations: "2-5", website_url: null, locale: "fr", source: "marketing-site", utm_source: null, utm_medium: null,
  utm_campaign: null, pilot_weekly_calls: null, pilot_ordering_system: null, status: "new", status_updated_at: null, ...over,
});

function reply(status: number, body: unknown, headers: Record<string, string> = {}) {
  return vi.fn(async () => new Response(typeof body === "string" ? body : JSON.stringify(body), { status, headers })) as unknown as typeof fetch & { mock: { calls: [string, RequestInit][] } };
}

describe("admin contract (shared with the Edge Function)", () => {
  it("accepts only the four statuses", () => {
    expect(["new", "contacted", "client", "not_interested"].every(isLeadStatus)).toBe(true);
    expect([undefined, "won", 1, null].some(isLeadStatus)).toBe(false);
  });

  it("formats CSV dates in Montréal time, sortable as text", () => {
    expect(formatCsvDate("2026-12-09T20:30:00Z")).toBe("2026-12-09 15:30");
    expect(formatCsvDate("2026-07-01T04:05:00Z")).toBe("2026-07-01 00:05");
    expect(formatCsvDate(null)).toBe("");
  });

  it("quotes commas and quotes, and defuses spreadsheet formulas", () => {
    expect(csvCell('Chez "Paul", Laval')).toBe('"Chez ""Paul"", Laval"');
    for (const f of ["=1+1", "+1", "-1", "@SUM(A1)"]) expect(csvCell(f).startsWith("'")).toBe(true);
    expect(csvCell(null)).toBe("");
  });

  it("starts the export with a BOM and French headers", () => {
    const csv = leadsToCsv([lead({ status: "client" })]);
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    expect(csv.split("\r\n")[1].split(",").slice(0, 4)).toEqual(["2026-12-09 15:30", "Client", "Julie", "Resto du Coin"]);
  });
});

describe("admin API client", () => {
  it("derives the admin function from the lead function URL", () => {
    expect(resolveAdminEndpoint(undefined, "https://abc.supabase.co/functions/v1/diagnostic-lead")).toBe(EP);
    expect(resolveAdminEndpoint("https://x.test/admin/", undefined)).toBe("https://x.test/admin");
    expect(resolveAdminEndpoint(undefined, undefined)).toBeNull();
    expect(resolveAdminEndpoint(undefined, "https://other.example/lead")).toBeNull();
  });

  it("maps every login answer to a result the page can explain", async () => {
    expect(await adminLogin(EP, "pw", reply(200, { token: "t", expiresAt: "2026-12-10T04:00:00Z" }))).toEqual({ ok: true, token: "t", expiresAt: "2026-12-10T04:00:00Z" });
    expect(await adminLogin(EP, "pw", reply(401, { attemptsRemaining: 2 }))).toEqual({ ok: false, kind: "wrong_password", attemptsRemaining: 2 });
    expect(await adminLogin(EP, "pw", reply(429, { retryAfterSeconds: 61 }))).toEqual({ ok: false, kind: "locked", retryAfterSeconds: 61 });
    expect(await adminLogin(EP, "pw", reply(503, { error: "not_configured" }))).toEqual({ ok: false, kind: "not_configured" });
    expect(await adminLogin(EP, "pw", reply(503, { error: "unavailable" }))).toEqual({ ok: false, kind: "unavailable" });
    expect(await adminLogin(EP, "pw", vi.fn(async () => { throw new TypeError("offline"); }) as unknown as typeof fetch)).toEqual({ ok: false, kind: "unavailable" });
  });

  it("explains failures in French, with singular and plural", () => {
    expect(loginMessage({ ok: false, kind: "wrong_password", attemptsRemaining: 1 })).toBe("Mot de passe incorrect. Encore 1 essai avant un blocage de 30 minutes.");
    expect(loginMessage({ ok: false, kind: "wrong_password", attemptsRemaining: 3 })).toContain("3 essais");
    expect(loginMessage({ ok: false, kind: "locked", retryAfterSeconds: 1500 })).toBe("Trop d'essais. Réessayez dans 25 minutes.");
    expect(loginMessage({ ok: false, kind: "locked", retryAfterSeconds: 5 })).toBe("Trop d'essais. Réessayez dans 1 minute.");
    expect(loginMessage({ ok: false, kind: "not_configured" })).toContain("pas encore activée");
  });

  it("sends the bearer token and turns a 401 into a session-expired error", async () => {
    const ok = reply(200, { leads: [lead(), lead({ status: "bogus" as never })] });
    const leads = await fetchLeads(EP, "tok", ok);
    expect(ok.mock.calls[0][0]).toBe(`${EP}/leads`);
    expect((ok.mock.calls[0][1].headers as Record<string, string>).authorization).toBe("Bearer tok");
    expect(leads.map((l) => l.status)).toEqual(["new", "new"]);
    await expect(fetchLeads(EP, "tok", reply(401, { error: "unauthorized" }))).rejects.toBeInstanceOf(AdminSessionExpiredError);
    await expect(fetchLeads(EP, "tok", reply(500, { error: "server" }))).rejects.toThrow(/HTTP 500/);
  });

  it("patches a status and downloads the CSV with the server's file name", async () => {
    const patch = reply(200, { lead: lead({ status: "client" }) });
    expect((await updateLeadStatus(EP, "tok", "abc", "client", patch)).status).toBe("client");
    expect(patch.mock.calls[0][1].method).toBe("PATCH");
    expect(patch.mock.calls[0][1].body).toBe(JSON.stringify({ status: "client" }));
    const csv = reply(200, "﻿Date\r\n", { "content-disposition": 'attachment; filename="restoboom-diagnostics-2026-12-09.csv"' });
    expect((await downloadLeadsCsv(EP, "tok", csv)).filename).toBe("restoboom-diagnostics-2026-12-09.csv");
  });
});

describe("admin session storage", () => {
  afterEach(() => vi.unstubAllGlobals());

  function stubStorage() {
    const store = new Map<string, string>();
    vi.stubGlobal("window", { sessionStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) } });
    return store;
  }

  it("keeps a valid session and drops an expired or corrupt one", () => {
    const store = stubStorage();
    saveAdminSession({ token: "t", expiresAt: "2026-12-10T04:00:00Z" });
    expect(loadAdminSession(Date.parse("2026-12-09T21:00:00Z"))).toEqual({ token: "t", expiresAt: "2026-12-10T04:00:00Z" });
    expect(loadAdminSession(Date.parse("2026-12-10T04:00:01Z"))).toBeNull();
    expect(store.size).toBe(0);
    store.set("rb_admin_session", "{oops");
    expect(loadAdminSession()).toBeNull();
    clearAdminSession();
  });

  it("does not throw when storage is blocked", () => {
    vi.stubGlobal("window", { get sessionStorage(): Storage { throw new Error("SecurityError"); } });
    expect(() => saveAdminSession({ token: "t", expiresAt: "2030-01-01T00:00:00Z" })).not.toThrow();
    expect(loadAdminSession()).toBeNull();
  });
});

describe("admin display", () => {
  it("uses Quebec conventions", () => {
    expect(formatAdminDate("2026-12-09T20:30:00Z")).toBe("09/12/2026 15:30");
    expect(formatAdminPhone("+14505550199")).toBe("(450) 555-0199");
    expect(formatAdminPhone(null)).toBe("—");
    expect(formatLocations("6+")).toBe("6 et plus");
  });

  it("counts and filters by status", () => {
    const rows = [lead(), lead({ id: "2", status: "client" }), lead({ id: "3", status: "client" })];
    expect(countByStatus(rows)).toEqual({ all: 3, new: 1, contacted: 0, client: 2, not_interested: 0 });
    expect(filterLeads(rows, "client").map((l) => l.id)).toEqual(["2", "3"]);
    expect(filterLeads(rows, "all")).toHaveLength(3);
  });
});

describe("« Appels IA » pilot applications in /admin", () => {
  it("tells a pilot application apart from a diagnostic request by its source", () => {
    expect(isPilotLead(lead({ source: "appels-ia-pilot" }))).toBe(true);
    expect(isPilotLead(lead())).toBe(false);
  });
  it("labels the weekly call bucket in French, with a dash when empty", () => {
    expect(formatWeeklyCalls("lt100")).toBe("Moins de 100");
    expect(formatWeeklyCalls("700+")).toBe("Plus de 700");
    expect(formatWeeklyCalls("unknown")).toBe("Ne sait pas");
    expect(formatWeeklyCalls(null)).toBe("—");
  });
  it("exports the pilot answers as the last two CSV columns", () => {
    const csv = leadsToCsv([lead({ source: "appels-ia-pilot", pilot_weekly_calls: "300-700", pilot_ordering_system: "Caisse, papier" })]);
    const [header, row] = csv.replace(/^﻿/, "").split("\r\n");
    expect(header.endsWith("Appels par semaine (pilote),Système de commande (pilote)")).toBe(true);
    expect(row.endsWith(`300-700,"Caisse, papier"`)).toBe(true);
  });
});
