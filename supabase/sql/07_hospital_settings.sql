-- =============================================================================
-- PEMA H-Center — 07 PARAMETRES HOPITAL
-- =============================================================================
-- Où lancer : Supabase Dashboard → SQL → New query → Run
-- But       : permettre au hospital_admin de compléter la fiche établissement.
-- =============================================================================

alter table public.hospitals
  add column if not exists display_name text,
  add column if not exists phone text,
  add column if not exists email text,
  add column if not exists commune text,
  add column if not exists quarter text,
  add column if not exists avenue_and_number text,
  add column if not exists rccm text,
  add column if not exists tax_number text,
  add column if not exists national_identification text,
  add column if not exists description text,
  add column if not exists configured_at timestamptz;

-- Vérification rapide :
-- select column_name, data_type
-- from information_schema.columns
-- where table_schema = 'public'
--   and table_name = 'hospitals'
--   and column_name in (
--     'display_name',
--     'phone',
--     'email',
--     'commune',
--     'quarter',
--     'avenue_and_number',
--     'rccm',
--     'tax_number',
--     'national_identification',
--     'description',
--     'configured_at'
--   );

-- Fin 07_hospital_settings.sql
