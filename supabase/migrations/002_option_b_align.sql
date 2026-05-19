-- Alignement Option B (si 001_saas_core.sql déjà appliqué)
-- Sinon, préférer 001_saas_core.sql mis à jour seul sur base vide.

-- Rôles : renommage enum
alter type public.staff_role rename value 'platform_superadmin' to 'superadmin';

do $$
begin
  if exists (
    select 1 from pg_enum e
    join pg_type t on e.enumtypid = t.oid
    where t.typname = 'staff_role' and e.enumlabel = 'doctor'
  ) then
    alter type public.staff_role rename value 'doctor' to 'medecin';
  end if;
end $$;

do $$
begin
  if exists (
    select 1 from pg_enum e join pg_type t on e.enumtypid = t.oid
    where t.typname = 'staff_role' and e.enumlabel = 'cashier'
  ) then
    alter type public.staff_role rename value 'cashier' to 'caisse';
  end if;
end $$;

do $$
begin
  if exists (
    select 1 from pg_enum e join pg_type t on e.enumtypid = t.oid
    where t.typname = 'staff_role' and e.enumlabel = 'lab_technician'
  ) then
    alter type public.staff_role rename value 'lab_technician' to 'labo';
  end if;
end $$;

do $$
begin
  if exists (
    select 1 from pg_enum e join pg_type t on e.enumtypid = t.oid
    where t.typname = 'staff_role' and e.enumlabel = 'receptionist'
  ) then
    alter type public.staff_role rename value 'receptionist' to 'accueil';
  end if;
end $$;

alter type public.staff_role add value if not exists 'admin';

update public.staff set role = 'admin' where role::text in ('nurse', 'pharmacist');

-- Hôpitaux : status au lieu de is_active
do $$
begin
  if not exists (select 1 from pg_type where typname = 'hospital_status') then
    create type public.hospital_status as enum ('pending', 'active', 'suspended');
  end if;
end $$;

alter table public.hospitals add column if not exists status public.hospital_status;

update public.hospitals
set status = case when is_active then 'active'::public.hospital_status else 'pending'::public.hospital_status end
where status is null;

alter table public.hospitals alter column status set default 'pending';
alter table public.hospitals alter column status set not null;

alter table public.hospitals drop column if exists is_active;

-- Staff : prénom / nom
alter table public.staff add column if not exists first_name text;
alter table public.staff add column if not exists last_name text;

update public.staff
set
  first_name = coalesce(first_name, split_part(full_name, ' ', 1)),
  last_name = coalesce(
    last_name,
    nullif(trim(substr(full_name from position(' ' in coalesce(full_name, '')))), '')
  )
where full_name is not null;

alter table public.staff drop column if exists full_name;

alter table public.staff drop constraint if exists staff_hospital_required;
alter table public.staff add constraint staff_hospital_required check (
  role = 'superadmin' or hospital_id is not null
);

alter table public.staff drop constraint if exists staff_superadmin_no_hospital;
alter table public.staff add constraint staff_superadmin_no_hospital check (
  role <> 'superadmin' or hospital_id is null
);

drop index if exists staff_platform_email_unique;
create unique index if not exists staff_superadmin_email_unique
  on public.staff (lower(email))
  where role = 'superadmin';

alter table public.invitations drop constraint if exists invitations_role_not_superadmin;
alter table public.invitations add constraint invitations_role_not_superadmin check (
  role <> 'superadmin'
);

-- Onboarding : hôpital créé au callback
alter table public.hospital_onboarding_tokens alter column hospital_id drop not null;

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_name = 'hospital_onboarding_tokens' and column_name = 'admin_email'
  ) then
    alter table public.hospital_onboarding_tokens rename column admin_email to email;
  end if;
end $$;

alter table public.hospital_onboarding_tokens add column if not exists email text;
alter table public.hospital_onboarding_tokens add column if not exists draft_hospital_name text;
alter table public.hospital_onboarding_tokens add column if not exists draft_slug text;
alter table public.hospital_onboarding_tokens add column if not exists draft_first_name text;
alter table public.hospital_onboarding_tokens add column if not exists draft_last_name text;
alter table public.hospital_onboarding_tokens add column if not exists draft_email text;
alter table public.hospital_onboarding_tokens add column if not exists submitted_at timestamptz;

alter table public.invitations add column if not exists draft_first_name text;
alter table public.invitations add column if not exists draft_last_name text;
alter table public.invitations add column if not exists draft_email text;
alter table public.invitations add column if not exists submitted_at timestamptz;
