"use client";

import { useState, useTransition } from "react";
import { generateOnboardingLink } from "@/lib/platform/actions";
import { formatDateTime } from "@/lib/platform/format";
import { CopyLinkButton } from "@/components/platform/copy-link-button";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function OnboardingLinkForm() {
  const [pending, startTransition] = useTransition();
  const [directorEmail, setDirectorEmail] = useState("");
  const [internalNote, setInternalNote] = useState("");
  const [result, setResult] = useState<
    Awaited<ReturnType<typeof generateOnboardingLink>> | null
  >(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nouvel hôpital</CardTitle>
        <CardDescription>
          Génère un lien d&apos;onboarding valable 7 jours. L&apos;établissement
          et le compte directeur sont créés lorsque le lien est utilisé.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid gap-2">
          <Label htmlFor="director-email">E-mail du directeur (optionnel)</Label>
          <Input
            id="director-email"
            type="email"
            placeholder="directeur@hopital.cd"
            value={directorEmail}
            onChange={(e) => setDirectorEmail(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="internal-note">Note interne (optionnel)</Label>
          <textarea
            id="internal-note"
            placeholder="Contexte, contact, région…"
            value={internalNote}
            onChange={(e) => setInternalNote(e.target.value)}
            rows={3}
            className={cn(
              "border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            )}
          />
        </div>
        <Button
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              setResult(
                await generateOnboardingLink({
                  directorEmail: directorEmail || undefined,
                  internalNote: internalNote || undefined,
                }),
              );
            })
          }
        >
          {pending ? "Génération…" : "Générer le lien"}
        </Button>
        {result?.ok === false && (
          <p className="text-sm text-destructive">{result.error}</p>
        )}
        {result?.ok === true && (
          <div className="rounded-md border border-border bg-muted/40 p-4 text-sm">
            <p className="font-medium">Lien à transmettre</p>
            <p className="mt-1 break-all font-mono text-xs">{result.onboardingUrl}</p>
            <p className="mt-2 text-muted-foreground">
              Expire le {formatDateTime(result.expiresAt)}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Ce lien reste recopiable depuis{" "}
              <span className="font-medium">Liens onboarding</span>.
            </p>
            <div className="mt-3">
              <CopyLinkButton url={result.onboardingUrl} variant="secondary" />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
