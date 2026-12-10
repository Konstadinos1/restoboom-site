/**
 * restoboom.com/admin backend: login (with lockout), the diagnostic-request list, status changes
 * and the CSV export. The site stays a static export; this function holds every privilege.
 *
 * Routes (under /functions/v1/restoboom-admin):
 *   POST  /login        { password }  → { token, expiresAt } | 401 { attemptsRemaining } | 429 { retryAfterSeconds }
 *   GET   /leads                       → { leads }
 *   PATCH /leads/:id    { status }     → { lead }
 *   GET   /export.csv                  → text/csv
 * Every route but /login needs "Authorization: Bearer <token>".
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { ADMIN_LEAD_COLUMNS, isLeadStatus, leadsToCsv, type AdminLead } from "../_shared/admin-contract.ts";
import { createSessionToken, loginClientKey, readAdminSecrets, verifyPassword, verifySessionToken, type AdminSecrets } from "./session.ts";

export const LOGIN_MAX_FAILURES = 5;
const LOGIN_WINDOW_SECONDS = 30 * 60;
const LOGIN_LOCK_SECONDS = 30 * 60;
const LIST_LIMIT = 2000;
const MAX_BODY_BYTES = 4_096;
const FUNCTION_NAME = "restoboom-admin";
const DEFAULT_ALLOWED_ORIGINS = "https://restoboom.com";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LEAD_SELECT = ADMIN_LEAD_COLUMNS.join(",");

type Ctx = { origin: string | null; secrets: AdminSecrets; supabase: SupabaseClient; nowMs: number };

/** ADMIN_ALLOWED_ORIGINS (comma-separated) replaces the default; read per request so tests can set it. */
function allowedOrigins(): string[] {
  return (Deno.env.get("ADMIN_ALLOWED_ORIGINS") ?? DEFAULT_ALLOWED_ORIGINS).split(",").map((o) => o.trim()).filter(Boolean);
}

function corsHeaders(origin: string | null): Record<string, string> {
  const allowed = allowedOrigins();
  return {
    "access-control-allow-origin": origin && allowed.includes(origin) ? origin : allowed[0],
    "access-control-allow-methods": "GET, POST, PATCH, OPTIONS",
    "access-control-allow-headers": "authorization, content-type",
    "access-control-expose-headers": "content-disposition",
    "cache-control": "no-store",
    vary: "origin",
  };
}

function json(status: number, body: unknown, origin: string | null): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders(origin), "content-type": "application/json" } });
}

/** Path segments after the function name: /functions/v1/restoboom-admin/leads/abc → ["leads", "abc"]. */
function routeSegments(req: Request): string[] {
  const parts = new URL(req.url).pathname.split("/").filter(Boolean);
  const at = parts.indexOf(FUNCTION_NAME);
  return at >= 0 ? parts.slice(at + 1) : parts;
}

async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return null;
  try {
    const body = JSON.parse(raw);
    return body && typeof body === "object" && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function secondsUntil(iso: string, nowMs: number): number {
  return Math.max(1, Math.ceil((new Date(iso).getTime() - nowMs) / 1000));
}

async function lockedUntil(ctx: Ctx, key: string): Promise<string | null> {
  const { data, error } = await ctx.supabase.rpc("admin_login_lock_status", { p_client_key: key });
  if (error) throw error;
  return typeof data === "string" && data ? data : null;
}

async function recordFailure(ctx: Ctx, key: string): Promise<{ failed_count: number; locked_until: string | null }> {
  const { data, error } = await ctx.supabase.rpc("admin_login_record_failure", {
    p_client_key: key,
    p_max_failures: LOGIN_MAX_FAILURES,
    p_window_seconds: LOGIN_WINDOW_SECONDS,
    p_lock_seconds: LOGIN_LOCK_SECONDS,
  });
  if (error) throw error;
  const row = Array.isArray(data) ? data[0] : data;
  if (!row || typeof row.failed_count !== "number") throw new Error("record failure returned no row");
  return row;
}

/**
 * Five wrong passwords from one client in 30 minutes lock it out for 30 minutes, even with the
 * right password. If the lockout store can't be reached the login fails closed.
 */
async function handleLogin(req: Request, ctx: Ctx): Promise<Response> {
  const body = await readJson(req);
  const password = typeof body?.password === "string" ? body.password : "";
  if (!password) return json(400, { error: "bad_request" }, ctx.origin);
  const key = await loginClientKey(clientIp(req), ctx.secrets);
  try {
    const locked = await lockedUntil(ctx, key);
    if (locked) return json(429, { error: "locked", retryAfterSeconds: secondsUntil(locked, ctx.nowMs) }, ctx.origin);
    if (await verifyPassword(password, ctx.secrets)) {
      const { error } = await ctx.supabase.rpc("admin_login_clear", { p_client_key: key });
      if (error) console.error("admin login: clear failures", error.message);
      return json(200, await createSessionToken(ctx.secrets, ctx.nowMs), ctx.origin);
    }
    const failure = await recordFailure(ctx, key);
    if (failure.locked_until) return json(429, { error: "locked", retryAfterSeconds: secondsUntil(failure.locked_until, ctx.nowMs) }, ctx.origin);
    return json(401, { error: "wrong_password", attemptsRemaining: LOGIN_MAX_FAILURES - failure.failed_count }, ctx.origin);
  } catch (err) {
    console.error("admin login: lockout store", err);
    return json(503, { error: "unavailable" }, ctx.origin);
  }
}

async function fetchLeads(ctx: Ctx): Promise<AdminLead[]> {
  const { data, error } = await ctx.supabase.from("diagnostic_leads").select(LEAD_SELECT).order("created_at", { ascending: false }).limit(LIST_LIMIT);
  if (error) throw error;
  return (data ?? []) as unknown as AdminLead[];
}

async function updateStatus(req: Request, ctx: Ctx, id: string | undefined): Promise<Response> {
  if (!id || !UUID.test(id)) return json(404, { error: "not_found" }, ctx.origin);
  const body = await readJson(req);
  if (!isLeadStatus(body?.status)) return json(422, { error: "invalid_status" }, ctx.origin);
  const { data, error } = await ctx.supabase
    .from("diagnostic_leads")
    .update({ status: body.status, status_updated_at: new Date(ctx.nowMs).toISOString() })
    .eq("id", id)
    .select(LEAD_SELECT)
    .maybeSingle();
  if (error) throw error;
  return data ? json(200, { lead: data }, ctx.origin) : json(404, { error: "not_found" }, ctx.origin);
}

async function exportCsv(ctx: Ctx): Promise<Response> {
  const csv = leadsToCsv(await fetchLeads(ctx));
  const day = new Date(ctx.nowMs).toISOString().slice(0, 10);
  return new Response(csv, {
    status: 200,
    headers: {
      ...corsHeaders(ctx.origin),
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="restoboom-diagnostics-${day}.csv"`,
    },
  });
}

/** Routes that need a valid session. */
async function handleAuthed(req: Request, ctx: Ctx, [resource, id]: string[]): Promise<Response> {
  if (req.method === "GET" && resource === "leads" && !id) return json(200, { leads: await fetchLeads(ctx) }, ctx.origin);
  if (req.method === "PATCH" && resource === "leads") return updateStatus(req, ctx, id);
  if (req.method === "GET" && resource === "export.csv") return exportCsv(ctx);
  return json(404, { error: "not_found" }, ctx.origin);
}

function bearer(req: Request): string | null {
  const header = req.headers.get("authorization") ?? "";
  return header.startsWith("Bearer ") ? header.slice("Bearer ".length).trim() : null;
}

export async function handleAdminRequest(req: Request): Promise<Response> {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
  if (origin && !allowedOrigins().includes(origin)) return json(403, { error: "origin_not_allowed" }, origin);
  const secrets = readAdminSecrets(Deno.env);
  if (!secrets) return json(503, { error: "not_configured" }, origin);
  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, secrets.serviceRoleKey, { auth: { persistSession: false } });
  const ctx: Ctx = { origin, secrets, supabase, nowMs: Date.now() };
  const segments = routeSegments(req);
  try {
    if (req.method === "POST" && segments[0] === "login") return await handleLogin(req, ctx);
    if (!(await verifySessionToken(bearer(req), secrets, ctx.nowMs))) return json(401, { error: "unauthorized" }, origin);
    return await handleAuthed(req, ctx, segments);
  } catch (err) {
    console.error("restoboom-admin failed", err);
    return json(500, { error: "server" }, origin);
  }
}
