import { Building2 } from "lucide-react";
import { brand } from "@/lib/brand";

export function NoHospitalBanner() {
  return (
    <div
      role="status"
      className="flex gap-3 border-b border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm"
    >
      <Building2
        className="mt-0.5 size-4 shrink-0 text-amber-700 dark:text-amber-400"
        aria-hidden
      />
      <div className="min-w-0 space-y-1">
        <p className="font-medium text-foreground">{brand.texts.noHospitalTitle}</p>
        <p className="leading-relaxed text-muted-foreground">
          {brand.texts.noHospitalDescription}
        </p>
      </div>
    </div>
  );
}
