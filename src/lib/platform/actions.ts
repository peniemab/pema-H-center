"use server";

import { revalidatePath } from "next/cache";
import { generateOpaqueToken } from "@/lib/auth/tokens";
import type { HospitalStatus } from "@/lib/auth/types";
import { requireSuperadmin } from "@/lib/auth/require-role";
import {
  createOnboardingToken,
  getOnboardingTokenById,
  rotateOnboardingToken,
} from "@/lib/db/onboarding";
import { buildOnboardingUrl } from "@/lib/platform/onboarding-url";
import {
  directorNeedsOnboarding,
  getPlatformHospitalById,
  updateHospitalStatus,
} from "@/lib/db/platform";

export type GenerateOnboardingLinkResult =
  | { ok: true; onboardingUrl: string; expiresAt: string }
  | { ok: false; error: string };

export type ActionResult =
  | { ok: true }
  | { ok: false; error: string };

/** Superadmin : nouveau lien (hôpital créé au callback). */
export async function generateOnboardingLink(input?: {
  hospitalName?: string;
  internalNote?: string;
}): Promise<GenerateOnboardingLinkResult> {
  try {
    const session = await requireSuperadmin();
    const hospitalName = input?.hospitalName?.trim();
    if (!hospitalName) {
      return { ok: false, error: "Le nom de l'hôpital est requis." };
    }

    const { raw, hash } = generateOpaqueToken();
    const expiresAt = new Date(Date.now() + 72 * 60 * 60 * 1000);

    const row = await createOnboardingToken({
      tokenHash: hash,
      rawToken: raw,
      expiresAt,
      createdByUserId: session.staff.user_id,
      hospitalName,
      internalNote: input?.internalNote,
    });

    revalidatePath("/platform/onboarding");
    revalidatePath("/platform");

    return {
      ok: true,
      onboardingUrl: buildOnboardingUrl(raw),
      expiresAt: row.expires_at,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur lors de la génération.";
    return { ok: false, error: message };
  }
}

export async function setHospitalStatusAction(
  hospitalId: string,
  status: HospitalStatus,
): Promise<ActionResult> {
  try {
    await requireSuperadmin();
    await updateHospitalStatus(hospitalId, status);
    revalidatePath("/platform");
    revalidatePath("/platform/hospitals");
    revalidatePath(`/platform/hospitals/${hospitalId}`);
    return { ok: true };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Action impossible.";
    return { ok: false, error: message };
  }
}

export async function regenerateHospitalOnboardingLink(
  hospitalId: string,
): Promise<GenerateOnboardingLinkResult> {
  try {
    const session = await requireSuperadmin();
    const hospital = await getPlatformHospitalById(hospitalId);
    if (!hospital) {
      return { ok: false, error: "Établissement introuvable." };
    }

    const needsLink = await directorNeedsOnboarding(hospitalId);
    if (!needsLink && hospital.director?.auth0_user_id) {
      return {
        ok: false,
        error: "Le directeur est déjà inscrit — aucun lien à régénérer.",
      };
    }

    const { raw, hash } = generateOpaqueToken();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const row = await createOnboardingToken({
      tokenHash: hash,
      rawToken: raw,
      expiresAt,
      createdByAuth0UserId: session.staff.auth0_user_id,
      email: hospital.director?.email ?? null,
      hospitalId,
    });

    revalidatePath(`/platform/hospitals/${hospitalId}`);
    revalidatePath("/platform/onboarding");

    return {
      ok: true,
      onboardingUrl: buildOnboardingUrl(raw),
      expiresAt: row.expires_at,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur lors de la génération.";
    return { ok: false, error: message };
  }
}

/** Recrée le secret d'un lien non utilisé (ancien jeton invalidé). */
export async function rotateOnboardingTokenAction(
  tokenId: string,
): Promise<GenerateOnboardingLinkResult> {
  try {
    await requireSuperadmin();
    const existing = await getOnboardingTokenById(tokenId);
    if (!existing) {
      return { ok: false, error: "Lien introuvable." };
    }
    if (existing.used_at) {
      return { ok: false, error: "Ce lien a déjà été utilisé." };
    }

    const { raw, hash } = generateOpaqueToken();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const row = await rotateOnboardingToken({
      tokenId,
      tokenHash: hash,
      rawToken: raw,
      expiresAt,
    });

    revalidatePath("/platform/onboarding");
    revalidatePath("/platform");

    return {
      ok: true,
      onboardingUrl: buildOnboardingUrl(raw),
      expiresAt: row.expires_at,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur lors de la régénération.";
    return { ok: false, error: message };
  }
}
