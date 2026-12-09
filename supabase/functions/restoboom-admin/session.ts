/**
 * Admin sessions without a session table: a signed, expiring token.
 *
 * The signing key is derived from the service-role key AND the admin password, so changing
 * RESTOBOOM_ADMIN_PASSWORD signs everyone out, and nothing extra has to be configured.
 */

export const SESSION_TTL_SECONDS = 8 * 60 * 60;
export const MIN_PASSWORD_LENGTH = 12;
const SESSION_KEY_LABEL = "restoboom-admin-session-v1";
const CLIENT_KEY_LABEL = "restoboom-admin-login";

const encoder = new TextEncoder();

function toHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

function toBase64Url(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text: string): Uint8Array | null {
  try {
    const padded = text.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (text.length % 4)) % 4);
    return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

async function hmac(keyMaterial: string, message: string): Promise<ArrayBuffer> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(keyMaterial), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return crypto.subtle.sign("HMAC", key, encoder.encode(message));
}

/** Constant-time over equal-length inputs: both sides are hashed first. */
async function timingSafeEqualText(a: string, b: string): Promise<boolean> {
  const [da, db] = await Promise.all([crypto.subtle.digest("SHA-256", encoder.encode(a)), crypto.subtle.digest("SHA-256", encoder.encode(b))]);
  const x = new Uint8Array(da);
  const y = new Uint8Array(db);
  let diff = 0;
  for (let i = 0; i < x.length; i += 1) diff |= x[i] ^ y[i];
  return diff === 0;
}

export type AdminSecrets = { password: string; serviceRoleKey: string };

/** null when the admin isn't set up (no password, or one too short to be safe). */
export function readAdminSecrets(env: { get(name: string): string | undefined }): AdminSecrets | null {
  const password = env.get("RESTOBOOM_ADMIN_PASSWORD") ?? "";
  const serviceRoleKey = env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  if (password.length < MIN_PASSWORD_LENGTH || !serviceRoleKey) return null;
  return { password, serviceRoleKey };
}

export function verifyPassword(candidate: string, secrets: AdminSecrets): Promise<boolean> {
  return timingSafeEqualText(candidate, secrets.password);
}

function sessionKey(secrets: AdminSecrets): string {
  return `${SESSION_KEY_LABEL}:${secrets.serviceRoleKey}:${secrets.password}`;
}

export async function createSessionToken(secrets: AdminSecrets, nowMs: number): Promise<{ token: string; expiresAt: string }> {
  const exp = Math.floor(nowMs / 1000) + SESSION_TTL_SECONDS;
  const payload = toBase64Url(encoder.encode(JSON.stringify({ exp })));
  const signature = toBase64Url(new Uint8Array(await hmac(sessionKey(secrets), payload)));
  return { token: `${payload}.${signature}`, expiresAt: new Date(exp * 1000).toISOString() };
}

export async function verifySessionToken(token: string | null, secrets: AdminSecrets, nowMs: number): Promise<boolean> {
  const [payload, signature, extra] = (token ?? "").split(".");
  if (!payload || !signature || extra !== undefined) return false;
  const expected = toBase64Url(new Uint8Array(await hmac(sessionKey(secrets), payload)));
  if (!(await timingSafeEqualText(signature, expected))) return false;
  const decoded = fromBase64Url(payload);
  if (!decoded) return false;
  try {
    const { exp } = JSON.parse(new TextDecoder().decode(decoded)) as { exp?: unknown };
    return typeof exp === "number" && exp * 1000 > nowMs;
  } catch {
    return false;
  }
}

/**
 * Lockout key for the shared admin_login_* functions: an HMAC of the client IP (no raw IP is
 * stored, Loi 25), labelled so it never collides with CyberSentinelPro's keys in the same table.
 */
export async function loginClientKey(clientIp: string, secrets: AdminSecrets): Promise<string> {
  return toHex(await hmac(`${CLIENT_KEY_LABEL}:${secrets.serviceRoleKey}`, clientIp));
}
