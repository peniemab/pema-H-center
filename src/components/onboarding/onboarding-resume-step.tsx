import { buttonVariants } from "@/components/ui/button-variants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type OnboardingResumeStepProps = {
  token: string;
  hospitalName: string | null;
  slug: string | null;
  directorEmail: string | null;
  linkExpired: boolean;
};

export function OnboardingResumeStep({
  token,
  hospitalName,
  slug,
  directorEmail,
  linkExpired,
}: OnboardingResumeStepProps) {
  const continueHref = `/onboarding/hospital/${token}/continue`;

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Finaliser la création</CardTitle>
        <CardDescription>
          Les informations de l&apos;établissement sont enregistrées. Cliquez
          ci-dessous pour activer votre espace directeur.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 text-sm">
        {hospitalName ? (
          <p>
            <span className="text-muted-foreground">Établissement :</span>{" "}
            <span className="font-medium">{hospitalName}</span>
            {slug ? (
              <span className="text-muted-foreground"> ({slug})</span>
            ) : null}
          </p>
        ) : null}
        {directorEmail ? (
          <p className="rounded-md border border-primary/30 bg-primary/5 px-3 py-2">
            <span className="text-muted-foreground">Compte connecté :</span>
            <br />
            <span className="font-mono font-medium">{directorEmail}</span>
          </p>
        ) : null}
        {linkExpired ? (
          <p className="text-amber-800 dark:text-amber-200">
            Ce lien a dépassé la date d&apos;expiration. Demandez un nouveau lien
            au superadmin.
          </p>
        ) : null}
        <a
          href={continueHref}
          className={cn(buttonVariants({ size: "lg" }), "w-full text-center")}
        >
          Activer mon établissement
        </a>
      </CardContent>
    </Card>
  );
}
