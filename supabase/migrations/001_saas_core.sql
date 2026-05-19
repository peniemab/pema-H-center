-- PEMA H-Center — socle SaaS multi-tenant (Option B)
-- Rôles : superadmin, hospital_admin (proprio), admin (adjoint), reception, medecin,
-- infirmier, technicien_labo, radiologue, pharmacien, caisse.

create extension if not exists "pgcrypto";

create type public.hospital_status as enum ('pending', 'active', 'suspended');

create table if not exists public.hospitals (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  logo_url text,
  status public.hospital_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create type public.staff_role as enum (
  'superadmin',
  'hospital_admin',
  'admin',
  'reception',
  'medecin',
  'infirmier',
  'technicien_labo',
  'radiologue',
  'pharmacien',
  'caisse'
);

create type public.staff_status as enum (
  'pending',
  'active',
  'disabled'
);

create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(),
  auth0_user_id text unique,
  hospital_id uuid references public.hospitals (id) on delete cascade,
  email text not null,
  first_name text,
  last_name text,
  role public.staff_role not null,
  status public.staff_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint staff_hospital_required check (
    role = 'superadmin' or hospital_id is not null
  ),
  constraint staff_superadmin_no_hospital check (
    role <> 'superadmin' or hospital_id is null
  )
);

create unique index if not exists staff_hospital_email_unique
  on public.staff (hospital_id, lower(email))
  where hospital_id is not null;

create unique index if not exists staff_superadmin_email_unique
  on public.staff (lower(email))
  where role = 'superadmin';

create index if not exists staff_auth0_user_id_idx on public.staff (auth0_user_id);
create index if not exists staff_hospital_id_idx on public.staff (hospital_id);

create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  hospital_id uuid not null references public.hospitals (id) on delete cascade,
  email text not null,
  role public.staff_role not null,
  token_hash text not null unique,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  invited_by_staff_id uuid references public.staff (id) on delete set null,
  draft_first_name text,
  draft_last_name text,
  draft_email text,
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  constraint invitations_role_not_elevated check (
    role not in ('superadmin', 'hospital_admin')
  )
);

create index if not exists invitations_hospital_id_idx on public.invitations (hospital_id);
create index if not exists invitations_email_idx on public.invitations (lower(email));

create table if not exists public.hospital_onboarding_tokens (
  id uuid primary key default gen_random_uuid(),
  hospital_id uuid references public.hospitals (id) on delete cascade,
  email text,
  token_hash text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_by_auth0_user_id text,
  draft_hospital_name text,
  draft_slug text,
  draft_first_name text,
  draft_last_name text,
  draft_email text,
  submitted_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists hospital_onboarding_tokens_hospital_id_idx
  on public.hospital_onboarding_tokens (hospital_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists hospitals_set_updated_at on public.hospitals;
create trigger hospitals_set_updated_at
  before update on public.hospitals
  for each row execute function public.set_updated_at();

drop trigger if exists staff_set_updated_at on public.staff;
create trigger staff_set_updated_at
  before update on public.staff
  for each row execute function public.set_updated_at();

alter table public.hospitals enable row level security;
alter table public.staff enable row level security;
alter table public.invitations enable row level security;
alter table public.hospital_onboarding_tokens enable row level security;
