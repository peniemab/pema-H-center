"use client";

import { useActionState } from "react";
import { createStaffInvite } from "@/lib/hospital/actions";
import { INVITABLE_ROLES, STAFF_ROLE_LABELS } from "@/lib/auth/types";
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

export function InviteStaffForm() {
  const [state, action, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => createStaffInvite(formData),
    null as Awaited<ReturnType<typeof createStaffInvite>> | null,
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inviter un collaborateur</CardTitle>
        <CardDescription>
          Lien d&apos;invitation valable 7 jours (e-mail + rôle métier).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" name="email" type="email" required />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="role">Rôle</Label>
            <select
              id="role"
              name="role"
              required
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
            >
              {INVITABLE_ROLES.map((role) => (
                <option key={role} value={role}>
                  {STAFF_ROLE_LABELS[role]}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit" disabled={pending}>
            {pending ? "Création…" : "Générer le lien d'invitation"}
          </Button>
          {state?.ok === false && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          {state?.ok === true && (
            <div className="rounded-md border border-border bg-muted/40 p-3 text-sm break-all">
              <a href={state.inviteUrl} className="text-primary underline">
                {state.inviteUrl}
              </a>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
