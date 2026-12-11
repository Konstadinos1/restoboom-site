export * from "../supabase/functions/_shared/lead-schema";

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
export type UtmParams = Partial<Record<(typeof UTM_KEYS)[number], string>>;
export const UTM_STORAGE_KEY = "rb_utm";
/** Without consent the landing UTM lives only in memory for this page session (survives client-side navigation). */
let memoryUtm: UtmParams = {};

/** Extract known UTM params from a query string. */
export function parseUtm(search: string): UtmParams {
  const params = new URLSearchParams(search);
  const out: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) out[key] = value.slice(0, 100);
  }
  return out;
}

/**
 * First-touch attribution: remember the UTM params of the landing page so a visitor
 * who browses to /diagnostic is still attributed. Pass `null` storage without consent:
 * they are then kept in memory only, never written to the browser.
 */
/** Drop the in-memory copy (tests, or a visitor who declines). */
export function forgetUtm(): void {
  memoryUtm = {};
}

export function captureUtm(storage: Pick<Storage, "getItem" | "setItem"> | null, search: string): UtmParams {
  const fresh = parseUtm(search);
  if (Object.keys(fresh).length > 0) {
    memoryUtm = fresh;
    storage?.setItem(UTM_STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }
  try {
    const stored = JSON.parse(storage?.getItem(UTM_STORAGE_KEY) || "{}") as UtmParams;
    return Object.keys(stored).length > 0 ? stored : memoryUtm;
  } catch {
    return memoryUtm;
  }
}
