import { Lock } from "lucide-react";
import { brand } from "@/lib/brand";
import { DemoModuleSandbox } from "@/components/discover/demo-module-sandbox";
import type { DiscoverNavItem } from "@/lib/discover-navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ModulePreviewProps = {
  module: DiscoverNavItem;
  highlights: string[];
};

type DemoModuleData = {
  stats: { label: string; value: string; detail: string }[];
  records: { label: string; value: string; status: string }[];
  activity: string[];
};

const fallbackDemoData: DemoModuleData = {
  stats: [
    { label: "Éléments suivis", value: "128", detail: "Vue d'exemple" },
    { label: "Actions du jour", value: "24", detail: "Simulation" },
    { label: "Alertes", value: "3", detail: "À traiter" },
  ],
  records: [
    { label: "Dossier exemple", value: "PEMA-001", status: "Actif" },
    { label: "Mise à jour", value: "Aujourd'hui", status: "Suivi" },
    { label: "Responsable", value: "Direction", status: "Lecture seule" },
  ],
  activity: [
    "Données de démonstration chargées.",
    "Module prêt pour configuration après invitation.",
    "Accès en écriture réservé au personnel autorisé.",
  ],
};

const demoModuleData: Record<string, DemoModuleData> = {
  "/accueil": {
    stats: [
      { label: "Tickets en attente", value: "27", detail: "5 urgences" },
      { label: "Patients appelés", value: "18", detail: "Depuis 8h" },
      { label: "Temps moyen", value: "14 min", detail: "Avant orientation" },
    ],
    records: [
      { label: "ACC-024", value: "Consultation générale · Guichet 2", status: "Appelé" },
      { label: "URG-007", value: "Urgences · Prioritaire", status: "En attente" },
      { label: "LAB-012", value: "Laboratoire · Prélèvement", status: "Orienté" },
    ],
    activity: [
      "Ticket ACC-024 appelé au guichet 2.",
      "Patient urgent placé en priorité.",
      "Ticket LAB-012 orienté vers prélèvement.",
    ],
  },
  "/patients": {
    stats: [
      { label: "Dossiers actifs", value: "2 318", detail: "+42 cette semaine" },
      { label: "Admissions", value: "36", detail: "Aujourd'hui" },
      { label: "Rendez-vous", value: "124", detail: "Prochaines 24h" },
    ],
    records: [
      { label: "PEMA-2026-0142", value: "Consultation générale", status: "En cours" },
      { label: "PEMA-2026-0141", value: "Admission maternité", status: "Orienté" },
      { label: "PEMA-2026-0138", value: "Sortie validée", status: "Clôturé" },
    ],
    activity: [
      "Nouvelle admission enregistrée à 08:15.",
      "Constantes ajoutées sur un dossier suivi.",
      "Document médical prêt pour impression.",
    ],
  },
  "/pharmacie": {
    stats: [
      { label: "Produits suivis", value: "486", detail: "17 catégories" },
      { label: "Stock faible", value: "12", detail: "À réapprovisionner" },
      { label: "Dispensations", value: "68", detail: "Aujourd'hui" },
    ],
    records: [
      { label: "Paracétamol 500mg", value: "38 boîtes", status: "Alerte" },
      { label: "Ceftriaxone 1g", value: "126 unités", status: "Stable" },
      { label: "Sérum salé 0,9%", value: "210 poches", status: "OK" },
    ],
    activity: [
      "Alerte seuil minimum sur Paracétamol 500mg.",
      "Ordonnance validée pour dispensation.",
      "Mouvement de stock enregistré en pharmacie centrale.",
    ],
  },
  "/laboratoire": {
    stats: [
      { label: "Analyses en cours", value: "74", detail: "18 urgentes" },
      { label: "Résultats prêts", value: "29", detail: "À transmettre" },
      { label: "Délai moyen", value: "46 min", detail: "Aujourd'hui" },
    ],
    records: [
      { label: "NFS", value: "12 demandes", status: "En cours" },
      { label: "Glycémie", value: "9 résultats", status: "Prêt" },
      { label: "CRP", value: "7 demandes", status: "Prioritaire" },
    ],
    activity: [
      "Résultat NFS validé par le technicien.",
      "Prélèvement reçu au laboratoire.",
      "Analyse urgente marquée prioritaire.",
    ],
  },
  "/caisse": {
    stats: [
      { label: "Paiements", value: "91", detail: "Aujourd'hui" },
      { label: "Recettes", value: "8,4M CDF", detail: "Caisse journalière" },
      { label: "Impayés", value: "2,1M CDF", detail: "À suivre" },
    ],
    records: [
      { label: "FAC-2026-0842", value: "125 000 CDF", status: "Payée" },
      { label: "FAC-2026-0841", value: "48 000 CDF", status: "Partiel" },
      { label: "FAC-2026-0839", value: "210 000 CDF", status: "En attente" },
    ],
    activity: [
      "Reçu généré après paiement mobile money.",
      "Facture partielle enregistrée à la caisse.",
      "Rapport journalier prêt pour contrôle.",
    ],
  },
  "/comptabilite": {
    stats: [
      { label: "Rapports", value: "18", detail: "Disponibles" },
      { label: "Recettes mensuelles", value: "214M CDF", detail: "+8,2%" },
      { label: "Exports", value: "6", detail: "Cette semaine" },
    ],
    records: [
      { label: "Rapport recettes", value: "Mai 2026", status: "Prêt" },
      { label: "Suivi impayés", value: "2,1M CDF", status: "À relancer" },
      { label: "Export caisse", value: "CSV/PDF", status: "Généré" },
    ],
    activity: [
      "Export comptable généré pour la direction.",
      "Écart de caisse signalé pour vérification.",
      "Rapport mensuel consolidé automatiquement.",
    ],
  },
  "/audit": {
    stats: [
      { label: "Actions tracées", value: "1 247", detail: "7 derniers jours" },
      { label: "Accès dossiers", value: "382", detail: "Contrôlés" },
      { label: "Alertes sécurité", value: "3", detail: "À vérifier" },
    ],
    records: [
      { label: "Connexion direction", value: "10:42", status: "Autorisé" },
      { label: "Dossier patient", value: "Modification", status: "Tracé" },
      { label: "Export rapport", value: "Utilisateur admin", status: "Journalisé" },
    ],
    activity: [
      "Accès à un dossier sensible enregistré.",
      "Modification de rôle détectée et journalisée.",
      "Rapport d'audit prêt pour contrôle interne.",
    ],
  },
  "/parametres": {
    stats: [
      { label: "Utilisateurs", value: "48", detail: "Rôles configurés" },
      { label: "Services", value: "9", detail: "Unités actives" },
      { label: "Modules", value: "7", detail: "Paramétrables" },
    ],
    records: [
      { label: "Direction", value: "Accès complet", status: "Actif" },
      { label: "Réception", value: "Admissions", status: "Configuré" },
      { label: "Pharmacie", value: "Stocks", status: "Configuré" },
    ],
    activity: [
      "Nouveau rôle prêt pour invitation.",
      "Logo établissement configurable.",
      "Préférences de facturation centralisées.",
    ],
  },
};

export function ModulePreview({ module, highlights }: ModulePreviewProps) {
  const demo = demoModuleData[module.href] ?? fallbackDemoData;

  return (
    <main className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <module.icon className="size-5" aria-hidden />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              {module.title}
            </h1>
            <p className="text-muted-foreground">{module.description}</p>
          </div>
        </div>
        <p className="flex items-center gap-2 rounded-md border border-dashed border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground sm:text-sm">
          <Lock className="size-3.5 shrink-0" aria-hidden />
          {brand.texts.modulePreviewLocked}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {demo.stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs font-medium text-secondary">
                {stat.detail}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Échantillon opérationnel</CardTitle>
            <CardDescription>
              Données fictives pour visualiser le module en conditions réelles.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {demo.records.map((record) => (
              <div
                key={`${record.label}-${record.value}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{record.label}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {record.value}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                  {record.status}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-secondary/20 bg-secondary/5">
          <CardHeader>
            <CardTitle>Activité récente</CardTitle>
            <CardDescription>
              Exemple de notifications que le personnel verrait au quotidien.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {demo.activity.map((item) => (
              <div key={item} className="flex gap-2 text-sm">
                <span
                  className="mt-1.5 size-2 shrink-0 rounded-full bg-secondary"
                  aria-hidden
                />
                <p className="text-muted-foreground">{item}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <DemoModuleSandbox moduleHref={module.href} />

      <div className="grid gap-4 sm:grid-cols-2">
        {highlights.map((text) => (
          <Card key={text} className="opacity-90">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Aperçu</CardTitle>
              <CardDescription>Fonctionnalité à venir</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
