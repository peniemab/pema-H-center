"use client";

import { useMemo, useState, type FormEvent } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type DemoRow = {
  id: string;
  label: string;
  value: string;
  status: string;
};

type SandboxScenario = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryPlaceholder: string;
  primaryType?: string;
  secondaryLabel: string;
  secondaryPlaceholder: string;
  secondaryType?: string;
  tertiaryLabel?: string;
  tertiaryPlaceholder?: string;
  tertiaryType?: string;
  submitLabel: string;
  successMessage: string;
  generatedStatus: string;
  rows: DemoRow[];
};

const scenarios: Record<string, SandboxScenario> = {
  "/accueil": {
    title: "Scénario accueil / Qmatic",
    description:
      "Créez un ticket d'attente, choisissez le service et simulez l'orientation du patient.",
    primaryLabel: "Patient ou ticket",
    primaryPlaceholder: "Ex. Grâce L. / ACC-028",
    secondaryLabel: "Service demandé",
    secondaryPlaceholder: "Ex. Consultation générale",
    tertiaryLabel: "Priorité",
    tertiaryPlaceholder: "Ex. Normal / Urgence",
    submitLabel: "Créer le ticket démo",
    successMessage: "Ticket ajouté dans la file d'attente démo uniquement.",
    generatedStatus: "En attente",
    rows: [
      { id: "q1", label: "ACC-024", value: "Consultation générale · Guichet 2", status: "Appelé" },
      { id: "q2", label: "URG-007", value: "Urgences · Prioritaire", status: "En attente" },
      { id: "q3", label: "LAB-012", value: "Laboratoire · Prélèvement", status: "Orienté" },
    ],
  },
  "/patients": {
    title: "Scénario patient",
    description: "Simulez une nouvelle admission et voyez le dossier apparaître dans la file.",
    primaryLabel: "Nom du patient",
    primaryPlaceholder: "Ex. Grâce L.",
    secondaryLabel: "Motif",
    secondaryPlaceholder: "Ex. Consultation pédiatrie",
    tertiaryLabel: "Date de naissance",
    tertiaryPlaceholder: "Date de naissance",
    tertiaryType: "date",
    submitLabel: "Créer un dossier démo",
    successMessage: "Dossier patient ajouté dans la démo uniquement.",
    generatedStatus: "Nouveau",
    rows: [
      { id: "p1", label: "PEMA-2026-0142", value: "Consultation générale", status: "En cours" },
      { id: "p2", label: "PEMA-2026-0141", value: "Admission maternité", status: "Orienté" },
      { id: "p3", label: "PEMA-2026-0138", value: "Sortie validée", status: "Clôturé" },
    ],
  },
  "/pharmacie": {
    title: "Scénario pharmacie",
    description: "Simulez une sortie de stock pour comprendre le suivi pharmacie.",
    primaryLabel: "Produit",
    primaryPlaceholder: "Ex. Amoxicilline 500mg",
    secondaryLabel: "Quantité sortie",
    secondaryPlaceholder: "Ex. 12 boîtes",
    submitLabel: "Simuler la dispensation",
    successMessage: "Mouvement de stock simulé sans impact réel.",
    generatedStatus: "Sortie démo",
    rows: [
      { id: "ph1", label: "Paracétamol 500mg", value: "38 boîtes", status: "Alerte" },
      { id: "ph2", label: "Ceftriaxone 1g", value: "126 unités", status: "Stable" },
      { id: "ph3", label: "Sérum salé 0,9%", value: "210 poches", status: "OK" },
    ],
  },
  "/laboratoire": {
    title: "Scénario laboratoire",
    description: "Créez une demande d'analyse fictive et suivez son statut.",
    primaryLabel: "Analyse demandée",
    primaryPlaceholder: "Ex. NFS + CRP",
    secondaryLabel: "Patient / service",
    secondaryPlaceholder: "Ex. Urgences",
    submitLabel: "Ajouter la demande",
    successMessage: "Demande laboratoire ajoutée dans la démo.",
    generatedStatus: "En attente",
    rows: [
      { id: "l1", label: "NFS", value: "12 demandes", status: "En cours" },
      { id: "l2", label: "Glycémie", value: "9 résultats", status: "Prêt" },
      { id: "l3", label: "CRP", value: "7 demandes", status: "Prioritaire" },
    ],
  },
  "/caisse": {
    title: "Scénario caisse",
    description: "Générez une facture fictive et visualisez le reçu dans la liste.",
    primaryLabel: "Libellé facture",
    primaryPlaceholder: "Ex. Consultation + labo",
    secondaryLabel: "Montant",
    secondaryPlaceholder: "Ex. 85 000 CDF",
    submitLabel: "Créer une facture démo",
    successMessage: "Facture générée localement, aucun paiement réel.",
    generatedStatus: "À encaisser",
    rows: [
      { id: "c1", label: "FAC-2026-0842", value: "125 000 CDF", status: "Payée" },
      { id: "c2", label: "FAC-2026-0841", value: "48 000 CDF", status: "Partiel" },
      { id: "c3", label: "FAC-2026-0839", value: "210 000 CDF", status: "En attente" },
    ],
  },
  "/comptabilite": {
    title: "Scénario comptabilité",
    description: "Préparez un rapport fictif comme le ferait une direction financière.",
    primaryLabel: "Rapport",
    primaryPlaceholder: "Ex. Recettes maternité",
    secondaryLabel: "Période",
    secondaryPlaceholder: "Ex. Mai 2026",
    submitLabel: "Générer un rapport démo",
    successMessage: "Rapport simulé, aucun fichier réel généré.",
    generatedStatus: "Prêt",
    rows: [
      { id: "co1", label: "Rapport recettes", value: "Mai 2026", status: "Prêt" },
      { id: "co2", label: "Suivi impayés", value: "2,1M CDF", status: "À relancer" },
      { id: "co3", label: "Export caisse", value: "CSV/PDF", status: "Généré" },
    ],
  },
  "/audit": {
    title: "Scénario audit",
    description: "Simulez une action sensible pour voir la trace d'audit créée.",
    primaryLabel: "Action",
    primaryPlaceholder: "Ex. Consultation dossier patient",
    secondaryLabel: "Utilisateur",
    secondaryPlaceholder: "Ex. Dr. Mbuyi",
    submitLabel: "Tracer l'action démo",
    successMessage: "Action journalisée dans la démo uniquement.",
    generatedStatus: "Journalisé",
    rows: [
      { id: "a1", label: "Connexion direction", value: "10:42", status: "Autorisé" },
      { id: "a2", label: "Dossier patient", value: "Modification", status: "Tracé" },
      { id: "a3", label: "Export rapport", value: "Utilisateur admin", status: "Journalisé" },
    ],
  },
  "/parametres": {
    title: "Scénario paramètres",
    description: "Ajoutez un service fictif pour comprendre la configuration d'un hôpital.",
    primaryLabel: "Service",
    primaryPlaceholder: "Ex. Pédiatrie",
    secondaryLabel: "Responsable",
    secondaryPlaceholder: "Ex. Dr. K.",
    submitLabel: "Ajouter le service démo",
    successMessage: "Service ajouté en local, sans modifier l'établissement.",
    generatedStatus: "Configuré",
    rows: [
      { id: "s1", label: "Direction", value: "Accès complet", status: "Actif" },
      { id: "s2", label: "Réception", value: "Admissions", status: "Configuré" },
      { id: "s3", label: "Pharmacie", value: "Stocks", status: "Configuré" },
    ],
  },
};

const fallbackScenario = scenarios["/patients"];

type DemoModuleSandboxProps = {
  moduleHref: string;
};

export function DemoModuleSandbox({ moduleHref }: DemoModuleSandboxProps) {
  const scenario = scenarios[moduleHref] ?? fallbackScenario;
  const initialRows = useMemo(() => scenario.rows, [scenario]);
  const [rows, setRows] = useState<DemoRow[]>(initialRows);
  const [primary, setPrimary] = useState("");
  const [secondary, setSecondary] = useState("");
  const [tertiary, setTertiary] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  function submitDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const label = primary.trim();
    const value = secondary.trim();
    const extraValue = tertiary.trim();
    if (!label || !value || (scenario.tertiaryLabel && !extraValue)) {
      setNotice("Complétez tous les champs pour lancer le scénario démo.");
      return;
    }

    const rowValue = scenario.tertiaryLabel
      ? `${value} · Né(e) le ${extraValue}`
      : value;

    setRows((current) => [
      {
        id: `${moduleHref}-${Date.now()}`,
        label,
        value: rowValue,
        status: scenario.generatedStatus,
      },
      ...current,
    ]);
    setPrimary("");
    setSecondary("");
    setTertiary("");
    setNotice(scenario.successMessage);
  }

  function resetDemo() {
    setRows(initialRows);
    setPrimary("");
    setSecondary("");
    setTertiary("");
    setNotice("Scénario réinitialisé.");
  }

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="size-4 text-primary" aria-hidden />
          {scenario.title}
        </CardTitle>
        <CardDescription>{scenario.description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={submitDemo} className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="demo-primary">
              {scenario.primaryLabel}
            </label>
            <Input
              id="demo-primary"
              type={scenario.primaryType}
              value={primary}
              onChange={(event) => setPrimary(event.target.value)}
              placeholder={scenario.primaryPlaceholder}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="demo-secondary">
              {scenario.secondaryLabel}
            </label>
            <Input
              id="demo-secondary"
              type={scenario.secondaryType}
              value={secondary}
              onChange={(event) => setSecondary(event.target.value)}
              placeholder={scenario.secondaryPlaceholder}
            />
          </div>
          {scenario.tertiaryLabel ? (
            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="demo-tertiary">
                {scenario.tertiaryLabel}
              </label>
              <Input
                id="demo-tertiary"
                type={scenario.tertiaryType}
                value={tertiary}
                onChange={(event) => setTertiary(event.target.value)}
                placeholder={scenario.tertiaryPlaceholder}
              />
            </div>
          ) : null}
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button type="submit" className="sm:flex-1">
              {scenario.submitLabel}
            </Button>
            <Button type="button" variant="outline" onClick={resetDemo}>
              <RotateCcw className="size-4" aria-hidden />
              Réinitialiser
            </Button>
          </div>
          <p className="rounded-md border border-dashed border-primary/30 bg-background/70 px-3 py-2 text-xs text-muted-foreground">
            Mode démo : l'action se passe uniquement dans votre navigateur.
            Aucune information n'est envoyée à la base de données.
          </p>
          {notice ? (
            <p className="text-sm font-medium text-primary" role="status">
              {notice}
            </p>
          ) : null}
        </form>

        <div className="space-y-3">
          {rows.map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background/80 p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{row.label}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {row.value}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
