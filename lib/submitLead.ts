import type { Lead } from "./lead";

export type SubmitConfig = {
  /** Supabase Edge Function URL (preferred: server-side validation, rate limit, notifications). */
  endpoint?: string;
  /** Legacy path: direct insert with the anon key into an insert-only RLS table. */
  supabaseUrl?: string;
  supabaseAnonKey?: string;
};

export type SubmitResult =
  | { ok: true; via: "endpoint" | "supabase" }
  | { ok: false; reason: "not_configured" | "rate_limited" | "invalid" | "network" | "server" | "timeout" };
export type FailureReason = Extract<SubmitResult, { ok: false }>["reason"];

const RATE_LIMITED_STATUS = 429;
const INVALID_STATUS = 422;
export const LEAD_TIMEOUT_MS = 12_000;
/** Long enough for a cold Edge Function to finish booting, short enough that the visitor is still watching. */
export const LEAD_RETRY_DELAY_MS = 1_500;
/** Failures a second attempt can fix. A timeout isn't one: the visitor already waited 12 s and the request may have landed. */
const TRANSIENT_REASONS: ReadonlySet<FailureReason> = new Set(["network", "server"]);

export function submitMode(config: SubmitConfig): "endpoint" | "supabase" | "none" {
  if (config.endpoint?.startsWith("https://")) return "endpoint";
  if (config.supabaseUrl && config.supabaseAnonKey) return "supabase";
  return "none";
}

async function postToEndpoint(endpoint: string, lead: Lead, fetchImpl: typeof fetch): Promise<SubmitResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), LEAD_TIMEOUT_MS);
  try {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(lead),
      signal: controller.signal,
    });
    if (res.ok) return { ok: true, via: "endpoint" };
    if (res.status === RATE_LIMITED_STATUS) return { ok: false, reason: "rate_limited" };
    if (res.status === INVALID_STATUS) return { ok: false, reason: "invalid" };
    return { ok: false, reason: "server" };
  } catch {
    return { ok: false, reason: controller.signal.aborted ? "timeout" : "network" };
  } finally {
    clearTimeout(timer);
  }
}

/** Only the original v1 columns, so the legacy path works before the v2 migration runs. */
async function insertViaSupabase(config: Required<Pick<SubmitConfig, "supabaseUrl" | "supabaseAnonKey">>, lead: Lead): Promise<SubmitResult> {
  try {
    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(config.supabaseUrl, config.supabaseAnonKey);
    const { error } = await supabase.from("diagnostic_leads").insert({
      name: lead.name,
      email: lead.email,
      restaurant: lead.restaurant,
      website_url: lead.website_url,
      locale: lead.locale,
      source: lead.source ?? "marketing-site",
    });
    return error ? { ok: false, reason: "server" } : { ok: true, via: "supabase" };
  } catch {
    return { ok: false, reason: "network" };
  }
}

export async function submitLead(lead: Lead, config: SubmitConfig, fetchImpl: typeof fetch = fetch): Promise<SubmitResult> {
  const mode = submitMode(config);
  if (mode === "endpoint") return postToEndpoint(config.endpoint as string, lead, fetchImpl);
  if (mode === "supabase") return insertViaSupabase({ supabaseUrl: config.supabaseUrl as string, supabaseAnonKey: config.supabaseAnonKey as string }, lead);
  return { ok: false, reason: "not_configured" };
}

export type RetryOptions = {
  fetchImpl?: typeof fetch;
  retryDelayMs?: number;
  sleep?: (ms: number) => Promise<void>;
  /** Called before the second attempt, e.g. to record how often the first one fails. */
  onRetry?: (reason: FailureReason) => void;
};

const sleepFor = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function isTransientFailure(reason: FailureReason): boolean {
  return TRANSIENT_REASONS.has(reason);
}

/**
 * submitLead with one automatic retry on a transient failure (cold Edge Function, dropped mobile
 * connection). A rare duplicate row is cheaper than a restaurant owner who gives up after one error.
 */
export async function submitLeadWithRetry(lead: Lead, config: SubmitConfig, options: RetryOptions = {}): Promise<SubmitResult> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const first = await submitLead(lead, config, fetchImpl);
  if (first.ok || !isTransientFailure(first.reason)) return first;
  options.onRetry?.(first.reason);
  await (options.sleep ?? sleepFor)(options.retryDelayMs ?? LEAD_RETRY_DELAY_MS);
  return submitLead(lead, config, fetchImpl);
}
