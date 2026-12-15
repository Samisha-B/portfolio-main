-- Run after 0004. Lets an application have several payments over time (deposit, then balance payments).
-- Only one payment can be waiting for a check at a time; confirmed payments can be many.

drop index if exists public.payments_one_live_per_application;
create unique index if not exists payments_one_submitted_per_application on public.payments (application_id) where status = 'submitted';
