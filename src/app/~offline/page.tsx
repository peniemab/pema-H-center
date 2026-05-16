import { SiteHeader } from "@/components/site-header";
import { brand } from "@/lib/brand";

export default function OfflinePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
        <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm">
          <h1 className="text-2xl font-semibold text-foreground">
            {brand.texts.offlineTitle}
          </h1>
          <p className="mt-3 max-w-sm text-muted">{brand.texts.offlineMessage}</p>
        </div>
      </main>
    </>
  );
}
