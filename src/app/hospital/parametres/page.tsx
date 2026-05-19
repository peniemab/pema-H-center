import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HospitalSettingsForm } from "@/components/hospital/hospital-settings-form";
import { requireHospitalDirection } from "@/lib/auth/require-role";
import { getHospitalSettingsById } from "@/lib/db/hospitals";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function HospitalSettingsPage() {
  const resolved = await requireHospitalDirection();
  const hospitalId = resolved.staff.hospital_id;

  if (!hospitalId) {
    throw new Error("Aucun hôpital rattaché à votre compte.");
  }

  const hospital = await getHospitalSettingsById(hospitalId);

  if (!hospital) {
    throw new Error("Hôpital introuvable.");
  }

  const completedFields = [
    hospital.name,
    hospital.display_name,
    hospital.phone,
    hospital.email,
    hospital.commune,
    hospital.quarter,
    hospital.avenue_and_number,
  ].filter(Boolean).length;
  const completion = Math.round((completedFields / 7) * 100);

  return (
    <main className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-muted-foreground">Paramètres</p>
          <h1 className="text-2xl font-semibold tracking-tight">
            Configuration de l'hôpital
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Complétez les informations de base de votre établissement avant
            d'inviter l'équipe et d'activer progressivement les modules.
          </p>
        </div>
        <Link
          href="/hospital/team"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Équipe & invitations
          <ArrowRight data-icon="inline-end" />
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
        <HospitalSettingsForm hospital={hospital} />

        <aside className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Progression</CardTitle>
              <CardDescription>
                Niveau de complétion de la fiche établissement.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Profil hôpital
                </span>
                <span className="text-sm font-semibold">{completion}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${completion}%` }}
                />
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <p>
                  Une fiche complète rendra les futurs modules plus cohérents :
                  reçus, rapports, invitations et documents imprimables.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}
