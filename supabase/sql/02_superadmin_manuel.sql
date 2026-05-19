-- =============================================================================
-- PEMA H-Center — 02 SUPERADMIN MANUEL
-- =============================================================================
-- Où lancer : Supabase Dashboard → SQL → New query → Run
-- Quand     : si PLATFORM_SUPERADMIN_EMAILS n'est pas dans .env.local
--             (sinon le 1er login crée le superadmin automatiquement)
--
-- 1) Connectez-vous sur http://localhost:3000 (Auth0)
-- 2) Ouvrez http://localhost:3000/auth/profile
-- 3) Copiez la valeur "sub" (ex. auth0|xxxxxxxx)
-- 4) Remplacez les valeurs ci-dessous puis exécutez ce script
-- =============================================================================

insert into public.staff (
  auth0_user_id,
  email,
  first_name,
  last_name,
  role,
  status,
  hospital_id
) values (
  'auth0|673738787878787878787878',
  'vous@example.com',
  'Prénom',
  'Nom',
  'superadmin',
  'active',
  null
);

-- Vérification :
-- select id, email, role, status from public.staff where role = 'superadmin';

-- Fin 02_superadmin_manuel.sql
