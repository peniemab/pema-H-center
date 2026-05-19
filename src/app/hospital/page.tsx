import { redirect } from "next/navigation";
import Link from "next/link";
import { requireHospitalDirection } from "@/lib/auth/require-role";
import { brand } from "@/lib/brand";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function HospitalDashboardPage() {
  const resolved = await requireHospitalDirection();

  if (resolved.staff.role === "superadmin") {
    redirect("/platform");
  }

  return (
    <main className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {resolved.hospital?.name ?? brand.texts.dashboardGreeting}
          </h1>
          <p className="text-muted-foreground">
            Espace directeur — modules métier à venir.
          </p>
        </div>
        <Link
          href="/hospital/team"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Équipe & invitations
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Patients</CardTitle>
            <CardDescription>Phase 1+</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Bientôt disponible</p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
