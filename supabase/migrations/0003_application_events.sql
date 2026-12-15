-- Run after 0001 and 0002. Activity history for each application.
-- Locked down like the other tables: only the server (service role) can read or write it.

create table if not exists public.application_events (
  id bigint generated always as identity primary key,
  application_id uuid not null references public.applications(id) on delete cascade,
  created_at timestamptz not null default now(),
  actor text not null,
  action text not null,
  detail text
);

create index if not exists application_events_app_idx on public.application_events (application_id, created_at desc);

alter table public.application_events enable row level security;
revoke all on public.application_events from anon, authenticated;
grant select, insert on public.application_events to service_role;
grant usage, select on all sequences in schema public to service_role;
