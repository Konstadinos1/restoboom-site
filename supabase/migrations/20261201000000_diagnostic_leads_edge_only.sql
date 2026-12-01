-- The diagnostic-lead Edge Function is now the only way in: it validates, rate-limits per hashed IP
-- and inserts with the service-role key. Closing the direct-from-browser path means the rate limit
-- and honeypot can't be bypassed with the public (anon/publishable) key.
drop policy if exists "anon can insert leads" on public.diagnostic_leads;

-- The Supabase project is shared with CyberSentinelPro (public.leads); say whose table this is.
comment on table public.diagnostic_leads is
  'RestoBoom — free diagnostic requests from restoboom.com (written only by the diagnostic-lead Edge Function). Retain 24 months, then delete.';
