import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  orientation?: "horizontal" | "center";
  size?: "sm" | "md" | "lg";
  tone?: "default" | "inverse" | "sidebar";
  subtitle?: string | null;
  subtitleClassName?: string;
  showSubtitle?: boolean;
};

const iconSize = {
  sm: "size-9 rounded-xl text-sm",
  md: "size-10 rounded-xl text-base",
  lg: "size-12 rounded-2xl text-lg",
};

const titleSize = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
};

export function BrandMark({
  className,
  orientation = "horizontal",
  size = "md",
  tone = "default",
  subtitle = brand.productLabel,
  subtitleClassName,
  showSubtitle = false,
}: BrandMarkProps) {
  const isCentered = orientation === "center";
  const isInverse = tone === "inverse";

  return (
    <div
      className={cn(
        "flex gap-3",
        isCentered ? "flex-col items-center text-center" : "items-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-center font-bold shadow-sm",
          iconSize[size],
          isInverse
            ? "bg-primary-foreground/15 text-primary-foreground"
            : "bg-primary text-primary-foreground",
        )}
        aria-hidden
      >
        {brand.shortName.charAt(0)}
      </div>
      <div className={cn("min-w-0", isCentered && "space-y-1")}>
        <p
          className={cn(
            "truncate font-pema-signature font-bold tracking-tight",
            titleSize[size],
            isInverse ? "text-primary-foreground" : "text-foreground",
          )}
        >
          Pema H-Center
        </p>
        {showSubtitle && subtitle ? (
          <p
            className={cn(
              "truncate text-xs font-medium",
              tone === "sidebar"
                ? "text-sidebar-foreground/70"
                : isInverse
                  ? "text-primary-foreground/75"
                  : "text-muted-foreground",
              subtitleClassName,
            )}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
