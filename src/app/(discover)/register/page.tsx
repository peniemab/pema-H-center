import Link from "next/link";
import { ArrowLeft, Building2, CheckCircle2, TriangleAlert } from "lucide-react";
import { ProfessionalRegisterForm } from "@/components/auth/professional-register-form";
import { BrandMark } from "@/components/brand-mark";
import { getValidOnboardingByRawToken } from "@/lib/db/onboarding";
import { formatDateTime } from "@/lib/platform/format";

type RegisterPageProps = {
  searchParams: Promise<{ invite?: string }>;
};

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const { invite } = await searchParams;
  const inviteToken = invite?.trim() ?? "";
  const invitation = inviteToken
    ? await getValidOnboardingByRawToken(inviteToken)
    : null;
  const hasInvalidInvite = Boolean(inviteToken && !invitation);

  return (
    <main className="min-h-dvh bg-background px-5 py-6 sm:px-8">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Retour
          </Link>
          <BrandMark size="sm" showSubtitle={false} />
        </header>

        <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
          <div className="mb-8 space-y-3 text-center">
            <div
              className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"
              aria-hidden
            >
              <Building2 className="size-6" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Créez votre compte
              </h1>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Créez votre compte professionnel avec votre adresse e-mail.
              </p>
            </div>
          </div>

          {invitation ? (
            <div className="mb-6 rounded-2xl border border-secondary/30 bg-secondary/10 p-4 text-sm">
              <div className="flex gap-3">
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-secondary"
                  aria-hidden
                />
                <div className="space-y-1">
                  <p className="font-medium text-foreground">
                    Invitation PEMA détectée
                  </p>
                  <p className="text-muted-foreground">
                    Vous êtes invité à créer le compte directeur de{" "}
                    <span className="font-medium text-foreground">
                      {invitation.draft_hospital_name ?? "cet établissement"}
                    </span>
                    .
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Ce lien expire le {formatDateTime(invitation.expires_at)}.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {hasInvalidInvite ? (
            <div className="mb-6 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm">
              <div className="flex gap-3">
                <TriangleAlert
                  className="mt-0.5 size-5 shrink-0 text-destructive"
                  aria-hidden
                />
                <div className="space-y-1">
                  <p className="font-medium text-foreground">
                    Lien d&apos;invitation invalide ou expiré
                  </p>
                  <p className="text-muted-foreground">
                    Contactez PEMA H-Center pour recevoir une nouvelle
                    invitation.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          <ProfessionalRegisterForm
            defaultInvitationToken={inviteToken}
            invitationReadonly={Boolean(invitation)}
          />
        </section>
      </div>
    </main>
  );
}
