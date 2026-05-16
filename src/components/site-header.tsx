import { brand } from "@/lib/brand";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-6 py-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white shadow-md"
          aria-hidden
        >
          {brand.shortName.charAt(0)}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
            {brand.productLabel}
          </p>
          <h1 className="text-lg font-semibold text-foreground">{brand.name}</h1>
        </div>
      </div>
    </header>
  );
}
