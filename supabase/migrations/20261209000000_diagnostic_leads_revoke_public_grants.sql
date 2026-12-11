-- Only the diagnostic-lead Edge Function (service_role) touches this table. RLS already blocks
-- row access for the public roles, but TRUNCATE is not covered by RLS, so remove the table grants too.
revoke all on table public.diagnostic_leads from anon, authenticated;
