import type { StaffRole } from "@/lib/auth/types";
import { hashToken } from "@/lib/auth/tokens";
import { createAdminClient } from "@/lib/supabase/admin";

export type InvitationRow = {
  id: string;
  hospital_id: string;
  email: string;
  role: StaffRole;
  expires_at: string;
  accepted_at: string | null;
  draft_first_name: string | null;
  draft_last_name: string | null;
  draft_email: string | null;
  submitted_at: string | null;
};

const invitationSelect =
  "id, hospital_id, email, role, expires_at, accepted_at, draft_first_name, draft_last_name, draft_email, submitted_at";

export async function createInvitation(input: {
  hospitalId: string;
  email: string;
  role: StaffRole;
  tokenHash: string;
  expiresAt: Date;
  invitedByStaffId?: string | null;
}): Promise<InvitationRow> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("invitations")
    .insert({
      hospital_id: input.hospitalId,
      email: input.email.toLowerCase(),
      role: input.role,
      token_hash: input.tokenHash,
      expires_at: input.expiresAt.toISOString(),
      invited_by_staff_id: input.invitedByStaffId ?? null,
    })
    .select(invitationSelect)
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Impossible de créer l'invitation.");
  }
  return data as InvitationRow;
}

export async function getValidInvitationByRawToken(
  rawToken: string,
): Promise<InvitationRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("invitations")
    .select(invitationSelect)
    .eq("token_hash", hashToken(rawToken))
    .is("accepted_at", null)
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  return (data as InvitationRow | null) ?? null;
}

export async function saveInvitationDraft(
  invitationId: string,
  draft: {
    firstName: string;
    lastName: string;
    email: string;
  },
) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("invitations")
    .update({
      draft_first_name: draft.firstName,
      draft_last_name: draft.lastName,
      draft_email: draft.email.toLowerCase(),
      submitted_at: new Date().toISOString(),
    })
    .eq("id", invitationId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function markInvitationAccepted(id: string) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("invitations")
    .update({ accepted_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
