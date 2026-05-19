import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { ProfessionalLoginForm } from "@/components/auth/professional-login-form";
import { PwaDownloadLink } from "@/components/auth/pwa-download-link";
import { brand } from "@/lib/brand";

const legalLinks = [
  "Conditions générales",
  "Mentions légales",
  "Politique de cookies",
  "Confidentialité",
  "Gestion des cookies et du consentement",
];

export default function EntryPage() {
  return (
    <main className="grid min-h-dvh bg-background lg:grid-cols-2">
      <section className="flex min-h-dvh flex-col px-5 py-6 sm:px-8 lg:px-12">
        <header className="flex flex-col items-center gap-3 text-center">
          <div
            className="flex size-10 items-center justify-center rounded-xl bg-primary text-base font-bold text-primary-foreground"
            aria-hidden
          >
            {brand.shortName.charAt(0)}
          </div>
          <div>
            <p className="font-pema-signature text-lg font-bold tracking-tight">
              Pema H-Center
            </p>
          </div>
        </header>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md space-y-8">
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-2xl">
                Identifiez-vous
              </h1>
              <p className="text-sm text-muted-foreground">
                Ou{" "}
                <Link
                  href="/register"
                  className="inline-flex font-medium text-primary hover:underline"
                >
                  créez un compte professionnel
                </Link>
              </p>
            </div>

            <ProfessionalLoginForm />

            <div className="space-y-3 text-sm">
              <Link
                href="/obtenir"
                className="inline-flex font-medium text-primary hover:underline"
              >
                Un problème pour vous connecter ?
              </Link>
            </div>

            <PwaDownloadLink />
          </div>
        </div>

        <footer className="flex flex-wrap gap-x-3 gap-y-2 text-xs text-muted-foreground">
          {legalLinks.map((label, index) => (
            <span key={label} className="inline-flex items-center gap-3">
              <Link
                href="/obtenir"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground hover:underline"
                title="Le lien ouvrira un nouvel onglet"
              >
                {label}
                <ExternalLink className="size-3" aria-hidden />
                <span className="sr-only">. Le lien ouvrira un nouvel onglet</span>
              </Link>
              {index < legalLinks.length - 1 ? <span aria-hidden>•</span> : null}
            </span>
          ))}
        </footer>
      </section>

      <aside className="hidden min-h-dvh flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-foreground/15 text-lg font-bold">
            {brand.shortName.charAt(0)}
          </div>
          <div>
            <p className="text-lg font-semibold">{brand.name}</p>
            <p className="text-sm text-primary-foreground/75">{brand.productLabel}</p>
          </div>
        </div>

        <div className="max-w-lg space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary-foreground/70">
            Accès partenaires
          </p>
          <h2 className="text-4xl font-semibold leading-tight">
            Pilotez votre établissement avec une plateforme pensée pour les
            équipes hospitalières.
          </h2>
          <p className="text-lg text-primary-foreground/80">
            Admissions, patients, file d&apos;attente, caisse, pharmacie,
            laboratoire, rapports et traçabilité dans un environnement privé.
          </p>
        </div>

        <div className="rounded-3xl bg-primary-foreground/10 p-6 backdrop-blur">
          <p className="text-sm text-primary-foreground/75">
            Nos solutions vous intéressent ?
          </p>
          <Link
            href="/obtenir"
            className="mt-2 inline-flex items-center gap-2 text-lg font-semibold hover:underline"
          >
            Découvrir nos offres
            <ArrowUpRight className="size-5" aria-hidden />
          </Link>
        </div>
      </aside>
    </main>
  );
}
