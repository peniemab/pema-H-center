import { brand } from "@/lib/brand";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          {brand.texts.dashboardGreeting}
        </h1>
        <p className="text-muted-foreground">{brand.texts.dashboardHint}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Patients</CardTitle>
            <CardDescription>Dossiers et admissions</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Bientôt disponible</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pharmacie</CardTitle>
            <CardDescription>Stocks et dispensation</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Bientôt disponible</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Laboratoire</CardTitle>
            <CardDescription>Analyses et résultats</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Bientôt disponible</p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
