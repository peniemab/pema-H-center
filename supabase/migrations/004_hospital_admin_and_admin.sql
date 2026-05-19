-- Propriétaire (hospital_admin) vs adjoint direction (admin)

alter type public.staff_role add value if not exists 'hospital_admin';

-- Si une migration antérieure a fusionné hospital_admin → admin pour les propriétaires,
-- à corriger manuellement selon votre base :
-- update staff set role = 'hospital_admin' where role = 'admin' and ...;

alter table public.invitations drop constraint if exists invitations_role_not_elevated;
alter table public.invitations add constraint invitations_role_not_elevated check (
  role not in ('superadmin', 'hospital_admin')
);
