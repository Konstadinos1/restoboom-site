/**
 * The admin token lives in sessionStorage: it survives a reload, not closing the tab, and is
 * dropped as soon as it expires. Storage can throw (private mode, blocked storage): then the
 * owner simply logs in again.
 */
import type { AdminSession } from "./api";

const STORAGE_KEY = "rb_admin_session";

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

export function saveAdminSession(session: AdminSession): void {
  try {
    storage()?.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Not persisted: the session still works until the page is reloaded.
  }
}

export function clearAdminSession(): void {
  try {
    storage()?.removeItem(STORAGE_KEY);
  } catch {
    // Nothing stored to clear.
  }
}

export function loadAdminSession(nowMs: number = Date.now()): AdminSession | null {
  try {
    const raw = storage()?.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminSession>;
    if (typeof parsed.token !== "string" || typeof parsed.expiresAt !== "string") return null;
    if (new Date(parsed.expiresAt).getTime() <= nowMs) {
      clearAdminSession();
      return null;
    }
    return { token: parsed.token, expiresAt: parsed.expiresAt };
  } catch {
    clearAdminSession();
    return null;
  }
}
