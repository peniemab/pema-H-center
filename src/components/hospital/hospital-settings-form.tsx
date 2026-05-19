"use client";

import { useActionState } from "react";
import { Building2, Save } from "lucide-react";
import type { HospitalSettingsRow } from "@/lib/db/hospitals";
import { updateHospitalSettingsAction } from "@/lib/hospital/settings-actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type HospitalSettingsFormProps = {
  hospital: HospitalSettingsRow;
};

export function HospitalSettingsForm({ hospital }: HospitalSettingsFormProps) {
  const [state, action, pending] = useActionState(
    updateHospitalSettingsAction,
    null,
  );

  return (
    <form action={action}>
      <Card>
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Building2 className="size-5" aria-hidden />
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle>Fiche établissement</CardTitle>
              <CardDescription>
                Ces informations identifient l'hôpital dans l'application.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Nom officiel"
              name="name"
              defaultValue={hospital.name}
              required
            />
            <Field
              label="Nom d'affichage"
              name="displayName"
              defaultValue={hospital.display_name ?? ""}
              placeholder={hospital.name}
            />
          </div>

          <Field
            label="Logo URL"
            name="logoUrl"
            type="url"
            defaultValue={hospital.logo_url ?? ""}
            placeholder="https://..."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Téléphone"
              name="phone"
              type="tel"
              defaultValue={hospital.phone ?? ""}
              placeholder="+243 ..."
            />
            <Field
              label="E-mail public"
              name="email"
              type="email"
              defaultValue={hospital.email ?? ""}
              placeholder="contact@hopital.cd"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Field
              label="Commune"
              name="commune"
              defaultValue={hospital.commune ?? ""}
              placeholder="Gombe"
            />
            <Field
              label="Quartier"
              name="quarter"
              defaultValue={hospital.quarter ?? ""}
              placeholder="Gare"
            />
            <Field
              label="Avenue et numéro"
              name="avenueAndNumber"
              defaultValue={hospital.avenue_and_number ?? ""}
              placeholder="Av. Tombalbaye, n°12"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Description courte</Label>
            <textarea
              id="description"
              name="description"
              defaultValue={hospital.description ?? ""}
              placeholder="Ex : Centre hospitalier privé spécialisé en soins généraux, urgences et maternité."
              rows={4}
              className="min-h-24 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          </div>

          {state ? (
            <p
              className={
                state.ok
                  ? "text-sm font-medium text-primary"
                  : "text-sm font-medium text-destructive"
              }
              role={state.ok ? "status" : "alert"}
            >
              {state.ok ? state.message : state.error}
            </p>
          ) : null}
        </CardContent>
        <CardFooter className="justify-end">
          <Button type="submit" size="lg" disabled={pending}>
            <Save data-icon="inline-start" />
            {pending ? "Sauvegarde..." : "Sauvegarder"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  defaultValue: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        className="bg-background"
      />
    </div>
  );
}
