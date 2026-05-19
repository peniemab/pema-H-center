import { redirect } from "next/navigation";
import { AcceptInviteForm } from "@/components/invite/accept-invite-form";
import { STAFF_ROLE_LABELS } from "@/lib/auth/types";
import { getValidInvitationByRawToken } from "@/lib/db/invitations";
import { getHospitalById } from "@/lib/db/hospitals";

type PageProps = {
  params: Promise<{ token: string }>;
};

export default async function InvitePage({ params }: PageProps) {
  const { token } = await params;
  const invitation = await getValidInvitationByRawToken(token);

  if (!invitation) {
    redirect("/auth/error?code=invalid");
  }

  if (invitation.submitted_at) {
    redirect(`/invite/${token}/continue`);
  }

  const hospital = await getHospitalById(invitation.hospital_id);
  const roleLabel =
    STAFF_ROLE_LABELS[invitation.role as keyof typeof STAFF_ROLE_LABELS] ??
    invitation.role;

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center p-6">
      <AcceptInviteForm
        token={token}
        invitedEmail={invitation.email}
        roleLabel={roleLabel}
        hospitalName={hospital?.name ?? "l'établissement"}
      />
    </div>
  );
}
