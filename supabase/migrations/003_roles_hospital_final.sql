-- Rôles définitifs PEMA (si 001/002 déjà appliqués avec anciens libellés)

update public.staff set role = 'admin' where role::text = 'hospital_admin';
update public.staff set role = 'reception' where role::text = 'accueil';
update public.staff set role = 'technicien_labo' where role::text = 'labo';

alter type public.staff_role add value if not exists 'reception';
alter type public.staff_role add value if not exists 'infirmier';
alter type public.staff_role add value if not exists 'technicien_labo';
alter type public.staff_role add value if not exists 'radiologue';
alter type public.staff_role add value if not exists 'pharmacien';

-- Renommages enum (ignorés si déjà faits)
do $$ begin
  alter type public.staff_role rename value 'accueil' to 'reception';
exception when others then null;
end $$;

do $$ begin
  alter type public.staff_role rename value 'labo' to 'technicien_labo';
exception when others then null;
end $$;

do $$ begin
  alter type public.staff_role rename value 'hospital_admin' to 'admin';
exception when others then null;
end $$;

alter table public.invitations drop constraint if exists invitations_role_not_superadmin;
alter table public.invitations drop constraint if exists invitations_role_not_elevated;
alter table public.invitations add constraint invitations_role_not_elevated check (
  role not in ('superadmin', 'admin')
);
