"use server";

import type { StaffRole } from "@/lib/auth/types";
import { INVITABLE_ROLES } from "@/lib/auth/types";
import { requireHospitalDirection } from "@/lib/auth/require-role";
import { generateOpaqueToken } from "@/lib/auth/tokens";
import { createInvitation } from "@/lib/db/invitations";

type InvitableRole = (typeof INVITABLE_ROLES)[number];

function isInvitableRole(role: string): role is InvitableRole {
  return (INVITABLE_ROLES as readonly string[]).includes(role);
}

export type CreateInviteResult =
  | { ok: true; inviteUrl: string }
  | { ok: false; error: string };

export async function createStaffInvite(
  formData: FormData,
): Promise<CreateInviteResult> {
  try {
    const resolved = await requireHospitalDirection();
    const hospitalId = resolved.staff.hospital_id;
    if (!hospitalId) {
      return { ok: false, error: "Établissement introuvable." };
    }

    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const roleRaw = String(formData.get("role") ?? "");

    if (!email) {
      return { ok: false, error: "E-mail requis." };
    }
    if (!isInvitableRole(roleRaw)) {
      return { ok: false, error: "Rôle invalide." };
    }
    const role = roleRaw as StaffRole;

    const { raw, hash } = generateOpaqueToken();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await createInvitation({
      hospitalId,
      email,
      role,
      tokenHash: hash,
      expiresAt,
      invitedByStaffId: resolved.staff.id,
    });

    const baseUrl = process.env.APP_BASE_URL ?? "http://localhost:3000";
    return { ok: true, inviteUrl: `${baseUrl}/invite/${raw}` };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Impossible de créer l'invitation.";
    return { ok: false, error: message };
  }
}
