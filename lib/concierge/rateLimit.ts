/**
 * Client-side throttle on typed messages. The curated concierge costs nothing per message, but the same limits are the contract for the
 * optional server-side model (see docs/concierge.md), so the UI already behaves the way that version will.
 */
export const RATE_WINDOW_MS = 60_000;
export const MAX_MESSAGES_PER_WINDOW = 8;
export const MAX_MESSAGES_PER_SESSION = 40;

export type RateDecision = { allowed: boolean; sentAt: readonly number[] };

/** `sentAt` holds every accepted message time for this page session; a refused message is not recorded. */
export function checkRateLimit(sentAt: readonly number[], now: number): RateDecision {
  const recent = sentAt.filter((t) => now - t < RATE_WINDOW_MS);
  if (sentAt.length >= MAX_MESSAGES_PER_SESSION || recent.length >= MAX_MESSAGES_PER_WINDOW) {
    return { allowed: false, sentAt };
  }
  return { allowed: true, sentAt: [...sentAt, now] };
}
