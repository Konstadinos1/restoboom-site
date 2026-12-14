-- « Appels IA » demo request: two answers stored with the lead, in the same table and queue as the
-- diagnostic form (source = 'appels-ia'). Columns keep the pilot_ prefix from the first draft of the page. Additive and nullable: existing rows and the diagnostic form
-- are unaffected. Run before deploying the diagnostic-lead and restoboom-admin functions that read them.
alter table public.diagnostic_leads
  add column if not exists pilot_weekly_calls text,
  add column if not exists pilot_ordering_system text;

alter table public.diagnostic_leads
  drop constraint if exists diagnostic_leads_pilot_weekly_calls_bucket,
  add constraint diagnostic_leads_pilot_weekly_calls_bucket
    check (pilot_weekly_calls is null or pilot_weekly_calls in ('lt100', '100-300', '300-700', '700+', 'unknown')),
  drop constraint if exists diagnostic_leads_pilot_ordering_system_length,
  add constraint diagnostic_leads_pilot_ordering_system_length
    check (pilot_ordering_system is null or char_length(pilot_ordering_system) <= 100);
