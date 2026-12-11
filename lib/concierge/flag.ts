/**
 * Build-time switch for the website concierge (Phase 1). Off unless NEXT_PUBLIC_CONCIERGE=on at build time, so
 * production (Vercel) never shows it until the owner turns it on there. Only PR previews and E2E builds set it today.
 * The comparison is written inline so the bundler can fold it to `false` and drop the concierge from production.
 */
export function isConciergeEnabled(value: string | undefined): boolean {
  return value === "on";
}

export const CONCIERGE_ENABLED = process.env.NEXT_PUBLIC_CONCIERGE === "on";
