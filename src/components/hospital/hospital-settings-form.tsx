"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { Building2, CheckCircle2, Pencil, Save, X } from "lucide-react";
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

type HospitalSettingsFormValues = {
  name: string;
  displayName: string;
  logoUrl: string;
  phone: string;
  email: string;
  commune: string;
  quarter: string;
  avenueAndNumber: string;
  rccm: string;
  taxNumber: string;
  nationalIdentification: string;
  description: string;
};

function valuesFromHospital(
  hospital: HospitalSettingsRow,
): HospitalSettingsFormValues {
  return {
    name: hospital.name,
    displayName: hospital.display_name ?? "",
    logoUrl: hospital.logo_url ?? "",
    phone: hospital.phone ?? "",
    email: hospital.email ?? "",
    commune: hospital.commune ?? "",
    quarter: hospital.quarter ?? "",
    avenueAndNumber: hospital.avenue_and_number ?? "",
    rccm: hospital.rccm ?? "",
    taxNumber: hospital.tax_number ?? "",
    nationalIdentification: hospital.national_identification ?? "",
    description: hospital.description ?? "",
  };
}

export function HospitalSettingsForm({ hospital }: HospitalSettingsFormProps) {
  const [state, action, pending] = useActionState(
    updateHospitalSettingsAction,
    null,
  );
  const initialValues = useMemo(() => valuesFromHospital(hospital), [hospital]);
  const [values, setValues] = useState(initialValues);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  useEffect(() => {
    if (state?.ok) {
      setIsEditing(false);
    }
  }, [state]);

  function updateValue(name: keyof HospitalSettingsFormValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function closeEditor() {
    setValues(initialValues);
    setIsEditing(false);
  }

  return (
    <form action={action}>
      <Card>
        <CardHeader className="gap-3 sm:flex sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Building2 className="size-5" aria-hidden />
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle>Configuration de l'hôpital</CardTitle>
              <CardDescription>
                Identité, contact, adresse et références administratives.
              </CardDescription>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {!isEditing && hospital.configured_at ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                <CheckCircle2 className="size-3.5" aria-hidden />
                Configuré
              </span>
            ) : null}
            {!isEditing && !hospital.configured_at ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                À compléter
              </span>
            ) : null}
            {!isEditing ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                <Pencil data-icon="inline-start" />
                {hospital.configured_at ? "Modifier" : "Configurer"}
              </Button>
            ) : (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={closeEditor}
                disabled={pending}
                aria-label="Fermer"
                title="Fermer"
              >
                <X aria-hidden />
              </Button>
            )}
          </div>
        </CardHeader>
        {!isEditing ? (
          <CardContent className="flex flex-col gap-2">
            {state?.ok ? (
              <p className="text-sm font-medium text-primary" role="status">
                {state.message}
              </p>
            ) : null}
          </CardContent>
        ) : (
          <>
            <CardContent className="flex flex-col gap-5">
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Nom officiel"
              name="name"
              value={values.name}
              onChange={updateValue}
              required
            />
            <Field
              label="Nom d'affichage"
              name="displayName"
              value={values.displayName}
              onChange={updateValue}
              placeholder={hospital.name}
            />
          </div>

          <Field
            label="Logo URL"
            name="logoUrl"
            type="url"
            value={values.logoUrl}
            onChange={updateValue}
            placeholder="https://..."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Téléphone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={updateValue}
              placeholder="+243 ..."
            />
            <Field
              label="E-mail public"
              name="email"
              type="email"
              value={values.email}
              onChange={updateValue}
              placeholder="contact@hopital.cd"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Field
              label="Commune"
              name="commune"
              value={values.commune}
              onChange={updateValue}
              placeholder="Gombe"
            />
            <Field
              label="Quartier"
              name="quarter"
              value={values.quarter}
              onChange={updateValue}
              placeholder="Gare"
            />
            <Field
              label="Avenue et numéro"
              name="avenueAndNumber"
              value={values.avenueAndNumber}
              onChange={updateValue}
              placeholder="Av. Tombalbaye, n°12"
            />
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-border p-4">
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium">Informations administratives</h3>
              <p className="text-sm text-muted-foreground">
                Ces références restent optionnelles et peuvent être complétées
                plus tard.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <Field
                label="RCCM"
                name="rccm"
                value={values.rccm}
                onChange={updateValue}
                placeholder="Ex : CD/KIN/RCCM/..."
              />
              <Field
                label="Numéro impôt fiscal"
                name="taxNumber"
                value={values.taxNumber}
                onChange={updateValue}
                placeholder="Ex : A1234567"
              />
              <Field
                label="Identification nationale"
                name="nationalIdentification"
                value={values.nationalIdentification}
                onChange={updateValue}
                placeholder="Ex : 01-..."
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Description courte</Label>
            <textarea
              id="description"
              name="description"
              value={values.description}
              onChange={(event) => updateValue("description", event.target.value)}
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
          </>
        )}
      </Card>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  name: keyof HospitalSettingsFormValues;
  value: string;
  onChange: (name: keyof HospitalSettingsFormValues, value: string) => void;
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
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        placeholder={placeholder}
        required={required}
        className="bg-background"
      />
    </div>
  );
}
