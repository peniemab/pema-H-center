"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { HospitalStatus } from "@/lib/auth/types";
import { setHospitalStatusAction } from "@/lib/platform/actions";
import { Button } from "@/components/ui/button";

type HospitalStatusActionsProps = {
  hospitalId: string;
  status: HospitalStatus;
  compact?: boolean;
};

export function HospitalStatusActions({
  hospitalId,
  status,
  compact,
}: HospitalStatusActionsProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function run(next: HospitalStatus) {
    startTransition(async () => {
      const result = await setHospitalStatusAction(hospitalId, next);
      if (result.ok) {
        router.refresh();
      } else {
        window.alert(result.error);
      }
    });
  }

  if (status === "suspended") {
    return (
      <Button
        type="button"
        size={compact ? "sm" : "default"}
        variant="outline"
        disabled={pending}
        onClick={() => run("active")}
      >
        Réactiver
      </Button>
    );
  }

  if (status === "active" || status === "pending") {
    return (
      <Button
        type="button"
        size={compact ? "sm" : "default"}
        variant="destructive"
        disabled={pending}
        onClick={() => run("suspended")}
      >
        Suspendre
      </Button>
    );
  }

  return null;
}
