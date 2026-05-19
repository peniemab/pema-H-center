"use client";

import { useActionState } from "react";
import { submitOnboardingForm } from "@/lib/onboarding/actions";
import { brand } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  token: string;
  userEmail: string;
  defaultFirstName?: string;
  defaultLastName?: string;
};

export function HospitalOnboardingForm({
  token,
  userEmail,
  defaultFirstName = "",
  defaultLastName = "",
}: Props) {
  const [state, action, pending] = useActionState(
    async (_prev: unknown, formData: FormData) =>
      submitOnboardingForm(token, formData),
    null as Awaited<ReturnType<typeof submitOnboardingForm>> | null,
  );

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Configurer votre établissement</CardTitle>
        <CardDescription>
          {brand.name} — vous êtes connecté avec{" "}
          <span className="font-medium text-foreground">{userEmail}</span>.
          Complétez les informations ci-dessous pour créer l&apos;organisation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="hospitalName">Nom de l&apos;hôpital</Label>
            <Input id="hospitalName" name="hospitalName" required />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="slug">Identifiant (slug)</Label>
            <Input
              id="slug"
              name="slug"
              required
              placeholder="hopital-saint-joseph"
              pattern="[a-z0-9-]+"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="firstName">Prénom</Label>
              <Input
                id="firstName"
                name="firstName"
                required
                defaultValue={defaultFirstName}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="lastName">Nom</Label>
              <Input
                id="lastName"
                name="lastName"
                required
                defaultValue={defaultLastName}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Compte Google / Auth0</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={userEmail}
              readOnly
              className="bg-muted"
            />
          </div>
          <Button type="submit" disabled={pending} size="lg">
            {pending ? "Création…" : "Créer l'établissement"}
          </Button>
          {state?.ok === false && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
