-- Follow-up status for each diagnostic request, set from /admin through the restoboom-admin
-- Edge Function (service role). New rows start as 'new'.
alter table public.diagnostic_leads
  add column if not exists status text not null default 'new',
  add column if not exists status_updated_at timestamptz;

alter table public.diagnostic_leads drop constraint if exists diagnostic_leads_status_check;
alter table public.diagnostic_leads
  add constraint diagnostic_leads_status_check
  check (status in ('new', 'contacted', 'client', 'not_interested'));

create index if not exists diagnostic_leads_status_idx on public.diagnostic_leads (status);
