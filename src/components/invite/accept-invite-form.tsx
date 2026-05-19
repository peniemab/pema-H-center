"use client";

import { useActionState } from "react";
import { submitInviteForm } from "@/lib/invite/actions";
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
  invitedEmail: string;
  roleLabel: string;
  hospitalName: string;
};

export function AcceptInviteForm({
  token,
  invitedEmail,
  roleLabel,
  hospitalName,
}: Props) {
  const [state, action, pending] = useActionState(
    async (_prev: unknown, formData: FormData) =>
      submitInviteForm(token, formData),
    null as Awaited<ReturnType<typeof submitInviteForm>> | null,
  );

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Rejoindre {hospitalName}</CardTitle>
        <CardDescription>
          Invitation {brand.name} — rôle : {roleLabel}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="firstName">Prénom</Label>
              <Input id="firstName" name="firstName" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="lastName">Nom</Label>
              <Input id="lastName" name="lastName" required />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              defaultValue={invitedEmail}
              readOnly
              className="bg-muted"
            />
          </div>
          <Button type="submit" disabled={pending} size="lg">
            {pending ? "Enregistrement…" : brand.texts.signupButton}
          </Button>
          {state?.ok === false && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
