import { Eye } from "lucide-react";
import { brand } from "@/lib/brand";

export function DiscoverModeBadge() {
  return (
    <div className="flex items-center gap-2 border-b border-primary/20 bg-primary/5 px-4 py-2 text-xs text-foreground sm:text-sm">
      <Eye className="size-3.5 shrink-0 text-primary sm:size-4" aria-hidden />
      <p className="min-w-0">
        <span className="font-medium">{brand.texts.discoverBadge}</span>
        <span className="hidden text-muted-foreground sm:inline">
          {" "}
          — {brand.texts.discoverHint}
        </span>
      </p>
    </div>
  );
}
