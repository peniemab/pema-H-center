import Link from "next/link";
import { ArrowRight, CheckCircle2, LockKeyhole } from "lucide-react";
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
            Paramètres de l'établissement
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Retrouvez ici les sous-paramètres de votre hôpital : identité,
            équipe, sécurité et modules. Chaque bloc se configure séparément.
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
        <div className="flex flex-col gap-4">
          <HospitalSettingsForm hospital={hospital} />

          <LockedSettingsCard
            title="Équipe, rôles et permissions"
            description="Gestion fine des membres, profils d'accès et droits par module."
          />
          <LockedSettingsCard
            title="Modules et préférences"
            description="Activation progressive des modules métier, règles internes et options de fonctionnement."
          />
          <LockedSettingsCard
            title="Sécurité du compte"
            description="Réauthentification, sessions, politiques de mot de passe et contrôles sensibles."
          />
        </div>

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

function LockedSettingsCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Card className="opacity-75">
      <CardHeader className="gap-3 sm:flex sm:flex-row sm:items-start">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <LockKeyhole className="size-5" aria-hidden />
        </div>
        <div className="flex flex-col gap-1">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
          <p className="text-xs font-medium text-muted-foreground">
            Sera configuré dans une prochaine étape.
          </p>
        </div>
      </CardHeader>
    </Card>
  );
}
