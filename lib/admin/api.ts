/**
 * Browser client for the restoboom-admin Edge Function (supabase/functions/restoboom-admin).
 * The site is a static export, so /admin talks to the function directly with a bearer token.
 */
import { isLeadStatus, type AdminLead, type LeadStatus } from "../../supabase/functions/_shared/admin-contract";

const LEAD_FUNCTION_PATH = /\/functions\/v1\/diagnostic-lead\/?$/;
const ADMIN_FUNCTION_PATH = "/functions/v1/restoboom-admin";
const HTTP_UNAUTHORIZED = 401;
const HTTP_TOO_MANY_REQUESTS = 429;
const HTTP_SERVICE_UNAVAILABLE = 503;
const SECONDS_PER_MINUTE = 60;

/** NEXT_PUBLIC_ADMIN_ENDPOINT, else the lead endpoint's sibling function; null when neither is set. */
export function resolveAdminEndpoint(explicit: string | undefined, leadEndpoint: string | undefined): string | null {
  if (explicit?.trim()) return explicit.trim().replace(/\/$/, "");
  if (leadEndpoint && LEAD_FUNCTION_PATH.test(leadEndpoint)) return leadEndpoint.replace(LEAD_FUNCTION_PATH, ADMIN_FUNCTION_PATH);
  return null;
}

export const ADMIN_ENDPOINT = resolveAdminEndpoint(process.env.NEXT_PUBLIC_ADMIN_ENDPOINT, process.env.NEXT_PUBLIC_LEAD_ENDPOINT);

export type AdminSession = { token: string; expiresAt: string };
export type LoginResult =
  | ({ ok: true } & AdminSession)
  | { ok: false; kind: "wrong_password"; attemptsRemaining: number }
  | { ok: false; kind: "locked"; retryAfterSeconds: number }
  | { ok: false; kind: "not_configured" | "unavailable" | "error" };

/** Thrown on 401 so the page can send the owner back to the login form. */
export class AdminSessionExpiredError extends Error {
  constructor() {
    super("admin session expired");
    this.name = "AdminSessionExpiredError";
  }
}

async function readBody(res: Response): Promise<Record<string, unknown>> {
  return (await res.json().catch(() => ({}))) as Record<string, unknown>;
}

function loginFailure(status: number, body: Record<string, unknown>): LoginResult {
  if (status === HTTP_UNAUTHORIZED && typeof body.attemptsRemaining === "number") return { ok: false, kind: "wrong_password", attemptsRemaining: body.attemptsRemaining };
  if (status === HTTP_TOO_MANY_REQUESTS && typeof body.retryAfterSeconds === "number") return { ok: false, kind: "locked", retryAfterSeconds: body.retryAfterSeconds };
  if (status === HTTP_SERVICE_UNAVAILABLE && body.error === "not_configured") return { ok: false, kind: "not_configured" };
  if (status >= 500) return { ok: false, kind: "unavailable" };
  return { ok: false, kind: "error" };
}

export async function adminLogin(endpoint: string, password: string, fetchImpl: typeof fetch = fetch): Promise<LoginResult> {
  try {
    const res = await fetchImpl(`${endpoint}/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password }) });
    const body = await readBody(res);
    if (res.ok && typeof body.token === "string" && typeof body.expiresAt === "string") return { ok: true, token: body.token, expiresAt: body.expiresAt };
    return loginFailure(res.status, body);
  } catch {
    return { ok: false, kind: "unavailable" };
  }
}

/** French message under the password box. */
export function loginMessage(result: Exclude<LoginResult, { ok: true }>): string {
  switch (result.kind) {
    case "wrong_password":
      return `Mot de passe incorrect. Encore ${result.attemptsRemaining} essai${result.attemptsRemaining > 1 ? "s" : ""} avant un blocage de 30 minutes.`;
    case "locked": {
      const minutes = Math.max(1, Math.ceil(result.retryAfterSeconds / SECONDS_PER_MINUTE));
      return `Trop d'essais. Réessayez dans ${minutes} minute${minutes > 1 ? "s" : ""}.`;
    }
    case "not_configured":
      return "L'administration n'est pas encore activée : le mot de passe n'est pas défini dans Supabase.";
    default:
      return "Connexion impossible pour le moment. Réessayez dans un instant.";
  }
}

async function authed(endpoint: string, token: string, path: string, init: RequestInit, fetchImpl: typeof fetch): Promise<Response> {
  const res = await fetchImpl(`${endpoint}${path}`, { ...init, headers: { ...(init.headers ?? {}), authorization: `Bearer ${token}` } });
  if (res.status === HTTP_UNAUTHORIZED) throw new AdminSessionExpiredError();
  if (!res.ok) throw new Error(`admin ${path} failed: HTTP ${res.status}`);
  return res;
}

export async function fetchLeads(endpoint: string, token: string, fetchImpl: typeof fetch = fetch): Promise<AdminLead[]> {
  const body = await readBody(await authed(endpoint, token, "/leads", { method: "GET" }, fetchImpl));
  if (!Array.isArray(body.leads)) throw new Error("admin /leads returned no list");
  return (body.leads as AdminLead[]).map((lead) => ({ ...lead, status: isLeadStatus(lead.status) ? lead.status : "new" }));
}

export async function updateLeadStatus(endpoint: string, token: string, id: string, status: LeadStatus, fetchImpl: typeof fetch = fetch): Promise<AdminLead> {
  const init = { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ status }) };
  const body = await readBody(await authed(endpoint, token, `/leads/${encodeURIComponent(id)}`, init, fetchImpl));
  if (!body.lead || typeof body.lead !== "object") throw new Error("admin PATCH returned no lead");
  return body.lead as AdminLead;
}

const FILENAME = /filename="([^"]+)"/;

export async function downloadLeadsCsv(endpoint: string, token: string, fetchImpl: typeof fetch = fetch): Promise<{ blob: Blob; filename: string }> {
  const res = await authed(endpoint, token, "/export.csv", { method: "GET" }, fetchImpl);
  const filename = FILENAME.exec(res.headers.get("content-disposition") ?? "")?.[1] ?? "restoboom-diagnostics.csv";
  return { blob: await res.blob(), filename };
}
