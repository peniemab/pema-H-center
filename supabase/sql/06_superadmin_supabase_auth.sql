-- =============================================================================
-- PEMA H-Center — 06 SUPERADMIN SUPABASE AUTH
-- =============================================================================
-- Où lancer : Supabase Dashboard → SQL → New query → Run
-- Quand     : après avoir créé / connecté le compte superadmin via Supabase Auth.
--
-- Comment trouver user_id :
--   Supabase Dashboard → Authentication → Users → copier l'UUID du compte.
--
-- Remplacez les valeurs ci-dessous puis exécutez.
-- =============================================================================

insert into public.staff (
  user_id,
  email,
  first_name,
  last_name,
  role,
  status,
  hospital_id
) values (
  '00000000-0000-0000-0000-000000000000',
  'vous@example.com',
  'Prénom',
  'Nom',
  'superadmin',
  'active',
  null
)
on conflict (user_id) where user_id is not null
do update set
  email = excluded.email,
  first_name = excluded.first_name,
  last_name = excluded.last_name,
  role = excluded.role,
  status = excluded.status,
  hospital_id = excluded.hospital_id,
  updated_at = now();

-- Vérification :
-- select id, user_id, email, role, status
-- from public.staff
-- where role = 'superadmin';

-- Fin 06_superadmin_supabase_auth.sql
