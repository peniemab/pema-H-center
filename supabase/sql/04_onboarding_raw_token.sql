-- Permet au superadmin de recopier un lien en attente (service role uniquement)
alter table public.hospital_onboarding_tokens
  add column if not exists raw_token text;
