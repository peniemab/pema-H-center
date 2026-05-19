import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";
import { ProfessionalRegisterForm } from "@/components/auth/professional-register-form";
import { brand } from "@/lib/brand";

export default function RegisterPage() {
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
          <div className="flex items-center gap-2">
            <div
              className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground"
              aria-hidden
            >
              {brand.shortName.charAt(0)}
            </div>
            <p className="font-pema-signature text-lg font-bold">Pema H-Center</p>
          </div>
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

          <ProfessionalRegisterForm />
        </section>
      </div>
    </main>
  );
}
