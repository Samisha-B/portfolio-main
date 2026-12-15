-- Run after 0001, 0002 and 0003. Quotes and QR payments.
-- Payments are checked by a person for now (the client pays by UPI QR and shares the reference;
-- the team confirms it against the bank statement). Razorpay can be added later as another method.

alter table public.applications
  add column if not exists quote jsonb,
  add column if not exists quote_created_at timestamptz,
  add column if not exists pay_token text unique;

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  method text not null default 'upi_qr' check (method in ('upi_qr', 'razorpay')),
  status text not null default 'submitted' check (status in ('submitted', 'verified', 'rejected')),
  amount_paise bigint not null check (amount_paise > 0),
  reference text not null,
  payer_name text,
  note text,
  verified_by text,
  verified_at timestamptz
);

-- The same payment reference cannot be used twice, and an application can have only one live payment.
create unique index if not exists payments_reference_uniq on public.payments (lower(reference)) where status <> 'rejected';
create unique index if not exists payments_one_live_per_application on public.payments (application_id) where status in ('submitted', 'verified');
create index if not exists payments_application_idx on public.payments (application_id);

alter table public.payments enable row level security;
revoke all on public.payments from anon, authenticated;
grant select, insert, update on public.payments to service_role;
