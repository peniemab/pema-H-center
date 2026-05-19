import { auth0 } from "@/lib/auth0";
import { buildAuthLogoutReturnPath } from "@/lib/auth/auth-urls";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

type OnboardingSessionNoticeProps = {
  onboardingPath: string;
};

/** Avertit si une session Auth0 (ex. superadmin) est déjà active sur le lien directeur. */
export async function OnboardingSessionNotice({
  onboardingPath,
}: OnboardingSessionNoticeProps) {
  const session = await auth0.getSession();
  if (!session?.user) {
    return null;
  }

  const email = session.user.email ?? "compte inconnu";
  const logoutHref = buildAuthLogoutReturnPath(onboardingPath);

  return (
    <Card className="mb-6 w-full max-w-lg border-amber-500/40 bg-amber-500/10">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Session déjà ouverte</CardTitle>
        <CardDescription>
          Vous êtes connecté en tant que{" "}
          <span className="font-medium text-foreground">{email}</span>. Pour
          créer le compte <strong>directeur</strong> de l&apos;hôpital, il faut
          une session Auth0 séparée (pas votre compte plateforme superadmin).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <a
          href={logoutHref}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          Se déconnecter et continuer
        </a>
      </CardContent>
    </Card>
  );
}
