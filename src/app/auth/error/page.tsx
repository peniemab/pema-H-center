import Link from "next/link";
import { AuthLoginButton } from "@/components/auth-login-button";
import { brand } from "@/lib/brand";
import { auth0 } from "@/lib/auth0";
import { buildAuthLogoutReturnPath } from "@/lib/auth/auth-urls";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const MESSAGES: Record<string, { title: string; description: string }> = {
  no_profile: {
    title: "Compte non provisionné",
    description:
      "Votre compte Auth0 existe, mais aucun accès PEMA n'est associé. Utilisez un lien d'invitation ou demandez à l'administrateur.",
  },
  config: {
    title: "Configuration serveur",
    description:
      "Supabase n'est pas configuré (SUPABASE_SERVICE_ROLE_KEY manquante dans .env.local). Contactez l'administrateur technique.",
  },
  unauthorized: {
    title: "Accès refusé",
    description: "Vous n'avez pas les droits pour accéder à cette section.",
  },
  inactive: {
    title: "Compte inactif",
    description: "Votre accès a été désactivé. Contactez l'administrateur.",
  },
  hospital: {
    title: "Établissement indisponible",
    description:
      "L'hôpital n'est pas encore activé ou n'est plus accessible.",
  },
  provision: {
    title: "Échec de l'activation",
    description:
      "Lien invalide ou expiré, ou e-mail Auth0 différent de celui du formulaire d'invitation.",
  },
  invalid: {
    title: "Lien invalide",
    description: "Ce lien n'est plus valide ou a déjà été utilisé.",
  },
  onboarding_email: {
    title: "Mauvais compte Auth0",
    description:
      "Vous êtes connecté avec un e-mail différent de celui saisi pour l'établissement. Déconnectez-vous, puis rouvrez le lien d'onboarding (ou utilisez une fenêtre privée).",
  },
};

type PageProps = {
  searchParams: Promise<{
    code?: string;
    reason?: string;
    expected?: string;
    connected?: string;
  }>;
};

export default async function AuthErrorPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const code = params.code ?? params.reason ?? "no_profile";
  const message = MESSAGES[code] ?? MESSAGES.no_profile;
  const session = await auth0.getSession();
  const connectedEmail =
    params.connected ?? session?.user?.email?.toLowerCase() ?? null;
  const expectedEmail = params.expected ?? null;
  const retryOnboardingHref = buildAuthLogoutReturnPath("/auth/continue-signup");

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{message.title}</CardTitle>
          <CardDescription>{message.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {code === "no_profile" && session?.user ? (
            <div className="rounded-md border border-border bg-muted/50 p-3 text-sm">
              <p className="font-medium">Fondateur plateforme — étape suivante</p>
              <ol className="mt-2 list-inside list-decimal space-y-1 text-muted-foreground">
                <li>
                  Copiez votre identifiant :{" "}
                  <code className="break-all text-foreground">
                    {session.user.sub}
                  </code>
                </li>
                <li>
                  Supabase SQL →{" "}
                  <code>02_superadmin_manuel.sql</code>
                </li>
                <li>Déconnectez-vous puis reconnectez-vous</li>
              </ol>
              <a
                href="/auth/profile"
                className="mt-2 inline-block text-primary underline"
              >
                Voir le profil Auth0 complet
              </a>
            </div>
          ) : null}

          {code === "onboarding_email" ? (
            <div className="rounded-md border border-border bg-muted/50 p-3 text-sm">
              {expectedEmail ? (
                <p>
                  <span className="text-muted-foreground">E-mail du formulaire :</span>{" "}
                  <span className="font-medium">{expectedEmail}</span>
                </p>
              ) : null}
              {connectedEmail ? (
                <p className={expectedEmail ? "mt-2" : undefined}>
                  <span className="text-muted-foreground">Compte Google connecté :</span>{" "}
                  <span className="font-medium">{connectedEmail}</span>
                </p>
              ) : null}
              <p className="mt-2 text-muted-foreground">
                Sur l&apos;écran Google, choisissez le compte qui correspond à
                l&apos;e-mail du formulaire (ou créez un compte avec cet e-mail).
              </p>
            </div>
          ) : null}

          {code === "onboarding_email" ? (
            <a
              href={retryOnboardingHref}
              className={cn(buttonVariants({ variant: "default" }), "w-full")}
            >
              Se déconnecter et réessayer Auth0
            </a>
          ) : (
            <AuthLoginButton className="w-full" size="default" />
          )}
          {code !== "onboarding_email" ? (
            <Link
              href="/auth/logout"
              className={cn(buttonVariants({ variant: "outline" }), "w-full")}
            >
              Se déconnecter
            </Link>
          ) : null}
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "w-full text-muted-foreground",
            )}
          >
            Retour à l&apos;accueil
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
