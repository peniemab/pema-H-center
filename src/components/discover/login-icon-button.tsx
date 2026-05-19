import { LogIn } from "lucide-react";
import { authLoginUrl, brand } from "@/lib/brand";
import { ButtonAnchor } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

type LoginIconButtonProps = {
  className?: string;
};

export function LoginIconButton({ className }: LoginIconButtonProps) {
  return (
    <ButtonAnchor
      variant="ghost"
      size="icon-sm"
      href={authLoginUrl}
      aria-label={brand.texts.loginButton}
      title={brand.texts.loginButton}
      className={cn("shrink-0 text-muted-foreground hover:text-foreground", className)}
    >
      <LogIn className="size-4" aria-hidden />
    </ButtonAnchor>
  );
}
