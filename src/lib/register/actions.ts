"use server";

import { redirect } from "next/navigation";
import { createHospital } from "@/lib/db/hospitals";
import {
  getValidOnboardingByRawToken,
  markOnboardingUsed,
} from "@/lib/db/onboarding";
import { createStaff } from "@/lib/db/staff";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export type RegisterProfessionalState =
  | { ok: false; error: string }
  | null;

function readRequired(formData: FormData, key: string, label: string): string {
  const value = String(formData.get(key) ?? "").trim();
  if (!value) {
    throw new Error(`${label} est requis.`);
  }
  return value;
}

function extractInviteToken(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }

  try {
    const url = new URL(trimmed);
    return url.searchParams.get("invite")?.trim() ?? trimmed;
  } catch {
    return trimmed;
  }
}

function internalHospitalSlug(name: string, tokenId: string): string {
  return `${name}-${tokenId.slice(0, 8)}`;
}

export async function registerProfessionalAccount(
  _previousState: RegisterProfessionalState,
  formData: FormData,
): Promise<RegisterProfessionalState> {
  try {
    const firstName = readRequired(formData, "firstName", "Le prénom");
    const lastName = readRequired(formData, "lastName", "Le nom");
    const email = readRequired(formData, "email", "L'e-mail").toLowerCase();
    const phoneCountryCode = readRequired(
      formData,
      "phoneCountryCode",
      "L'indicatif téléphonique",
    );
    const phone = readRequired(formData, "phone", "Le numéro de téléphone");
    const password = readRequired(formData, "password", "Le mot de passe");
    const confirmPassword = readRequired(
      formData,
      "confirmPassword",
      "La confirmation du mot de passe",
    );
    const inviteToken = extractInviteToken(
      readRequired(formData, "invitationToken", "Le lien d'invitation"),
    );

    if (password !== confirmPassword) {
      return { ok: false, error: "Les deux mots de passe ne correspondent pas." };
    }

    const onboarding = await getValidOnboardingByRawToken(inviteToken);
    if (!onboarding?.draft_hospital_name) {
      return {
        ok: false,
        error: "Lien d'invitation invalide, expiré ou déjà utilisé.",
      };
    }

    const admin = createAdminClient();
    const { data: createdUser, error: createUserError } =
      await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
          first_name: firstName,
          last_name: lastName,
          phone: `${phoneCountryCode} ${phone}`,
          commune: String(formData.get("commune") ?? "").trim() || null,
          quarter: String(formData.get("quarter") ?? "").trim() || null,
          avenue_and_number:
            String(formData.get("avenueAndNumber") ?? "").trim() || null,
          specialty: String(formData.get("specialty") ?? "").trim() || null,
          requested_role: "hospital_admin",
        },
      });

    if (createUserError || !createdUser.user) {
      return {
        ok: false,
        error:
          createUserError?.message ??
          "Impossible de créer le compte professionnel.",
      };
    }

    const hospital = await createHospital({
      name: onboarding.draft_hospital_name,
      slug: internalHospitalSlug(onboarding.draft_hospital_name, onboarding.id),
      status: "active",
    });

    await createStaff({
      hospitalId: hospital.id,
      email,
      role: "hospital_admin",
      firstName,
      lastName,
      userId: createdUser.user.id,
      status: "active",
    });

    await markOnboardingUsed(onboarding.id, hospital.id);

    const supabase = await createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      return {
        ok: false,
        error:
          "Compte créé, mais la connexion automatique a échoué. Connectez-vous depuis la page d'accueil.",
      };
    }
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : "Impossible de créer le compte professionnel.",
    };
  }

  redirect("/hospital");
}
