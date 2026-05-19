import { hashToken } from "@/lib/auth/tokens";
import { createAdminClient } from "@/lib/supabase/admin";

export type OnboardingTokenRow = {
  id: string;
  hospital_id: string | null;
  email: string | null;
  internal_note: string | null;
  raw_token: string | null;
  expires_at: string;
  used_at: string | null;
  created_at: string;
  draft_hospital_name: string | null;
  draft_slug: string | null;
  draft_first_name: string | null;
  draft_last_name: string | null;
  draft_email: string | null;
  submitted_at: string | null;
};

const onboardingSelect =
  "id, hospital_id, email, internal_note, raw_token, expires_at, used_at, created_at, draft_hospital_name, draft_slug, draft_first_name, draft_last_name, draft_email, submitted_at";

export async function createOnboardingToken(input: {
  tokenHash: string;
  rawToken: string;
  expiresAt: Date;
  createdByAuth0UserId?: string | null;
  createdByUserId?: string | null;
  email?: string | null;
  hospitalId?: string | null;
  hospitalName?: string | null;
  internalNote?: string | null;
}): Promise<OnboardingTokenRow> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospital_onboarding_tokens")
    .insert({
      token_hash: input.tokenHash,
      raw_token: input.rawToken,
      expires_at: input.expiresAt.toISOString(),
      created_by_auth0_user_id: input.createdByAuth0UserId ?? null,
      created_by_user_id: input.createdByUserId ?? null,
      email: input.email?.toLowerCase() ?? null,
      hospital_id: input.hospitalId ?? null,
      draft_hospital_name: input.hospitalName?.trim() || null,
      internal_note: input.internalNote?.trim() || null,
    })
    .select(onboardingSelect)
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Impossible de créer le lien d'onboarding.");
  }
  return data as OnboardingTokenRow;
}

export async function getValidOnboardingByRawToken(
  rawToken: string,
): Promise<OnboardingTokenRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospital_onboarding_tokens")
    .select(onboardingSelect)
    .eq("token_hash", hashToken(rawToken))
    .is("used_at", null)
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  return (data as OnboardingTokenRow | null) ?? null;
}

/** Après formulaire : lit le brouillon même si le lien a expiré (tant que non utilisé). */
export async function getOnboardingTokenByRaw(
  rawToken: string,
): Promise<OnboardingTokenRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospital_onboarding_tokens")
    .select(onboardingSelect)
    .eq("token_hash", hashToken(rawToken))
    .is("used_at", null)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  return (data as OnboardingTokenRow | null) ?? null;
}

export async function saveOnboardingDraft(
  tokenId: string,
  draft: {
    hospitalName: string;
    slug: string;
    firstName: string;
    lastName: string;
    email: string;
  },
) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("hospital_onboarding_tokens")
    .update({
      draft_hospital_name: draft.hospitalName,
      draft_slug: draft.slug,
      draft_first_name: draft.firstName,
      draft_last_name: draft.lastName,
      draft_email: draft.email.toLowerCase(),
      submitted_at: new Date().toISOString(),
    })
    .eq("id", tokenId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function getOnboardingTokenById(
  id: string,
): Promise<OnboardingTokenRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospital_onboarding_tokens")
    .select(onboardingSelect)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  return (data as OnboardingTokenRow | null) ?? null;
}

export async function rotateOnboardingToken(input: {
  tokenId: string;
  tokenHash: string;
  rawToken: string;
  expiresAt: Date;
}): Promise<OnboardingTokenRow> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospital_onboarding_tokens")
    .update({
      token_hash: input.tokenHash,
      raw_token: input.rawToken,
      expires_at: input.expiresAt.toISOString(),
    })
    .eq("id", input.tokenId)
    .is("used_at", null)
    .select(onboardingSelect)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  if (!data) {
    throw new Error(
      "Impossible de régénérer ce lien (utilisé, expiré ou introuvable).",
    );
  }
  return data as OnboardingTokenRow;
}

export async function markOnboardingUsed(id: string, hospitalId: string) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("hospital_onboarding_tokens")
    .update({
      used_at: new Date().toISOString(),
      hospital_id: hospitalId,
      raw_token: null,
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
