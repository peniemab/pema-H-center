import Link from "next/link";
import { brand } from "@/lib/brand";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

type ObtainAccessButtonProps = {
  className?: string;
};

export function ObtainAccessButton({ className }: ObtainAccessButtonProps) {
  return (
    <Link
      href="/obtenir"
      className={cn(
        buttonVariants({ size: "sm" }),
        "shrink-0 px-3 sm:px-4",
        className,
      )}
    >
      <span className="sm:hidden">Obtenir</span>
      <span className="hidden sm:inline">{brand.texts.obtainAccessButton}</span>
    </Link>
  );
}
