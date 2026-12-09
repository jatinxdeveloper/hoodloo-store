-- Run once in the Supabase SQL editor. Only the server service role may access this table.
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  first_name text not null check (char_length(first_name) between 1 and 80),
  email text not null check (char_length(email) <= 254 and email = lower(email)),
  phone text check (phone is null or phone ~ '^\+91[6-9][0-9]{9}$'),
  consent boolean not null check (consent = true),
  consent_version text not null,
  created_at timestamptz not null default now()
);
create unique index if not exists waitlist_email_unique on public.waitlist (lower(email));
alter table public.waitlist enable row level security;
revoke all on public.waitlist from anon, authenticated;
grant insert on public.waitlist to service_role;
