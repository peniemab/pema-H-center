import { redirect } from "next/navigation";
import { requireHospitalDirection } from "@/lib/auth/require-role";
import { InviteStaffForm } from "@/components/hospital/invite-staff-form";

export default async function HospitalTeamPage() {
  const resolved = await requireHospitalDirection();

  if (resolved.staff.role === "superadmin") {
    redirect("/platform");
  }

  return (
    <main className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Équipe</h1>
        <p className="text-muted-foreground">
          Invitations personnel pour {resolved.hospital?.name}.
        </p>
      </div>
      <InviteStaffForm />
    </main>
  );
}
