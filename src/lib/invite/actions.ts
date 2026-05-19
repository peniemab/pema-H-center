"use server";

import { redirect } from "next/navigation";
import {
  getValidInvitationByRawToken,
  saveInvitationDraft,
} from "@/lib/db/invitations";

export type SubmitInviteResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitInviteForm(
  rawToken: string,
  formData: FormData,
): Promise<SubmitInviteResult> {
  const invitation = await getValidInvitationByRawToken(rawToken);
  if (!invitation) {
    return { ok: false, error: "Invitation invalide ou expirée." };
  }

  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!firstName || !lastName || !email) {
    return { ok: false, error: "Tous les champs sont requis." };
  }

  if (email !== invitation.email.toLowerCase()) {
    return {
      ok: false,
      error: "L'e-mail doit correspondre à celui de l'invitation.",
    };
  }

  await saveInvitationDraft(invitation.id, { firstName, lastName, email });
  redirect(`/invite/${rawToken}/continue`);
}
