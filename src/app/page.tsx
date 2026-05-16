import { AuthProfile } from "@/components/auth-profile";
import { InstallPwa } from "@/components/install-pwa";
import { SiteHeader } from "@/components/site-header";
import { brand } from "@/lib/brand";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-12">
          <div className="mb-8 inline-flex w-fit items-center rounded-full bg-primary-light/40 px-4 py-1.5 text-xs font-semibold text-primary-dark">
            {brand.texts.homeBadge}
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <section className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-secondary">
                {brand.texts.welcomeTitle}
              </p>
              <h2 className="max-w-xl text-3xl font-semibold leading-snug text-foreground sm:text-4xl">
                {brand.slogan}
              </h2>
              <p className="max-w-xl text-lg text-muted">
                {brand.texts.welcomeSubtitle}
              </p>
            </section>

            <section className="flex flex-col items-center gap-6 lg:items-stretch">
              <AuthProfile />
              <InstallPwa />
            </section>
          </div>
        </main>

        <footer className="border-t border-border bg-surface px-6 py-6">
          <p className="mx-auto max-w-5xl text-center text-xs text-muted">
            {brand.texts.footer}
          </p>
        </footer>
      </div>
    </>
  );
}
