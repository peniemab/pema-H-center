-- =============================================================================
-- PEMA H-Center — 05 SUPABASE AUTH V2 (transition douce)
-- =============================================================================
-- Où lancer : Supabase Dashboard → SQL → New query → Run
-- But       : préparer le passage Auth0 → Supabase Auth sans supprimer l'existant.
--
-- Cette migration :
--   1) ajoute staff.user_id vers auth.users(id)
--   2) ajoute les rôles métier manquants pour la V2
--   3) garde auth0_user_id pendant la transition
--   4) ajoute created_by_user_id sur les liens onboarding
--
-- IMPORTANT :
--   - Ne supprime rien.
--   - Peut être lancée sur la base actuelle.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Rôles V2 supplémentaires
-- ---------------------------------------------------------------------------
do $$
begin
  if not exists (
    select 1
    from pg_enum e
    join pg_type t on t.oid = e.enumtypid
    where t.typname = 'staff_role'
      and e.enumlabel = 'sage_femme'
  ) then
    alter type public.staff_role add value 'sage_femme';
  end if;
end $$;

-- ---------------------------------------------------------------------------
-- Supabase Auth : lien direct staff → auth.users
-- ---------------------------------------------------------------------------
alter table public.staff
  add column if not exists user_id uuid references auth.users (id) on delete set null;

create unique index if not exists staff_user_id_unique
  on public.staff (user_id)
  where user_id is not null;

create index if not exists staff_user_id_idx
  on public.staff (user_id);

-- ---------------------------------------------------------------------------
-- Invitations / onboarding créés par un utilisateur Supabase Auth
-- ---------------------------------------------------------------------------
alter table public.hospital_onboarding_tokens
  add column if not exists created_by_user_id uuid references auth.users (id) on delete set null;

-- `created_by_auth0_user_id` reste présent pendant la transition.

-- ---------------------------------------------------------------------------
-- Vérification rapide
-- ---------------------------------------------------------------------------
-- select column_name, data_type
-- from information_schema.columns
-- where table_schema = 'public'
--   and table_name = 'staff'
--   and column_name in ('auth0_user_id', 'user_id');

-- Fin 05_supabase_auth_v2_transition.sql
