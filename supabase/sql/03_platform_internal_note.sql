-- Note interne superadmin sur les liens d'onboarding (optionnel)
alter table public.hospital_onboarding_tokens
  add column if not exists internal_note text;
