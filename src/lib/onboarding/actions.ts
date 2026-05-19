"use server";

import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";
import {
  getValidOnboardingByRawToken,
  saveOnboardingDraft,
} from "@/lib/db/onboarding";

export type SubmitOnboardingResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitOnboardingForm(
  rawToken: string,
  formData: FormData,
): Promise<SubmitOnboardingResult> {
  const session = await auth0.getSession();
  const sessionEmail = session?.user?.email?.trim().toLowerCase();

  if (!sessionEmail) {
    return {
      ok: false,
      error: "Connectez-vous d'abord via le lien d'invitation.",
    };
  }

  const onboarding = await getValidOnboardingByRawToken(rawToken);
  if (!onboarding) {
    return { ok: false, error: "Lien d'onboarding invalide ou expiré." };
  }

  const hospitalName = String(formData.get("hospitalName") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();

  if (!hospitalName || !slug || !firstName || !lastName) {
    return { ok: false, error: "Tous les champs sont requis." };
  }

  await saveOnboardingDraft(onboarding.id, {
    hospitalName,
    slug,
    firstName,
    lastName,
    email: sessionEmail,
  });

  redirect(`/onboarding/hospital/${rawToken}/continue`);
}
