import { BrandMark } from "@/components/brand-mark";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-6 py-4">
        <BrandMark
          size="lg"
          subtitleClassName="uppercase tracking-wider text-secondary"
        />
      </div>
    </header>
  );
}
