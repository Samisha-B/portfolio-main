-- Sang Froid: applications and first-three slots.
-- Run once in the Supabase SQL editor (or via the Supabase CLI).
-- Both tables are locked down: only the server (service role) can read or write them.
-- The public site reads slot status only through the public_slots view.

create extension if not exists pgcrypto;

create table if not exists public.slots (
  id smallint primary key check (id between 1 and 3),
  status text not null default 'available' check (status in ('available','booked','in_progress','completed')),
  application_id uuid unique,
  public_visible boolean not null default false,
  client_name text,
  category text,
  site_url text,
  preview_image text,
  description text,
  services text[] not null default '{}',
  review_quote text,
  review_author text,
  case_study_href text,
  updated_at timestamptz not null default now()
);

-- Starting state from the brief: slot 1 completed, slot 2 in progress, slot 3 available.
-- Confirm these match reality before launch.
insert into public.slots (id, status) values (1, 'completed'), (2, 'in_progress'), (3, 'available')
on conflict (id) do nothing;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'new' check (status in (
    'new','under_review','approved','awaiting_registration','awaiting_payment','registered','rejected'
  )),
  payment_status text not null default 'none' check (payment_status in ('none','pending','paid','failed','cancelled')),
  offer_open_at_submit boolean not null,
  slot_id smallint unique references public.slots(id),
  full_name text not null,
  email text not null,
  phone text not null,
  business_name text not null,
  women_led boolean not null,
  services text[] not null,
  answers jsonb not null,
  ip_hash text,
  internal_notes text
);

create index if not exists applications_email_created_idx on public.applications (email, created_at desc);
create index if not exists applications_status_idx on public.applications (status);

alter table public.slots
  add constraint slots_application_fk foreign key (application_id) references public.applications(id);

alter table public.slots enable row level security;
alter table public.applications enable row level security;
revoke all on public.slots from anon, authenticated;
revoke all on public.applications from anon, authenticated;

-- Public, read-only view. Client details appear only for a completed slot the team has marked public.
-- It never exposes application ids, applicant data or the women-led flag.
create or replace view public.public_slots as
select
  id,
  status,
  case when status = 'completed' and public_visible then client_name end as client_name,
  case when status = 'completed' and public_visible then category end as category,
  case when status = 'completed' and public_visible then site_url end as site_url,
  case when status = 'completed' and public_visible then preview_image end as preview_image,
  case when status = 'completed' and public_visible then description end as description,
  case when status = 'completed' and public_visible then services end as services,
  case when status = 'completed' and public_visible then review_quote end as review_quote,
  case when status = 'completed' and public_visible then review_author end as review_author,
  case when status = 'completed' and public_visible then case_study_href end as case_study_href
from public.slots;
grant select on public.public_slots to anon, authenticated;

-- Atomic slot claim. Called by the server when the team approves an application.
-- Row locks guarantee two applicants can never take the same slot, and a fourth can never claim.
-- Returns the slot id, or null when all three slots are taken.
create or replace function public.claim_slot(p_application_id uuid)
returns smallint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_status text;
  v_existing smallint;
  v_slot smallint;
begin
  select status, slot_id into v_status, v_existing
  from public.applications where id = p_application_id for update;
  if not found then
    raise exception 'application not found';
  end if;
  if v_status <> 'approved' then
    raise exception 'application must be approved before claiming a slot';
  end if;
  if v_existing is not null then
    return v_existing;
  end if;

  select id into v_slot
  from public.slots
  where status = 'available' and application_id is null
  order by id limit 1
  for update;
  if v_slot is null then
    return null;
  end if;

  update public.slots set status = 'booked', application_id = p_application_id, updated_at = now() where id = v_slot;
  update public.applications set slot_id = v_slot, status = 'awaiting_registration', updated_at = now() where id = p_application_id;
  return v_slot;
end;
$$;
revoke all on function public.claim_slot(uuid) from public, anon, authenticated;
grant execute on function public.claim_slot(uuid) to service_role;
