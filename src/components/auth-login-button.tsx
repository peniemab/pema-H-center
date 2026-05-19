import { brand, authLoginUrl } from "@/lib/brand";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";

type AuthLoginButtonProps = {
  className?: string;
  size?: VariantProps<typeof buttonVariants>["size"];
};

/**
 * Lien pleine page vers Auth0 — ne pas utiliser next/link (évite erreur RSC sur /auth/login).
 */
export function AuthLoginButton({ className, size = "lg" }: AuthLoginButtonProps) {
  return (
    <a
      href={authLoginUrl}
      className={cn(buttonVariants({ size }), className)}
    >
      {brand.texts.loginButton}
    </a>
  );
}
