import { ModulePreview } from "@/components/discover/module-preview";
import { discoverNavItems } from "@/lib/discover-navigation";

const moduleItem = discoverNavItems.find((i) => i.href === "/comptabilite")!;

export default function DiscoverComptabilitePage() {
  return (
    <ModulePreview
      module={moduleItem}
      highlights={[
        "Tableau de bord financier (recettes, encaissements)",
        "Suivi des impayés et avoirs",
        "Rapports par période, service et caissier",
        "Exports comptables (CSV, PDF) vers logiciel externe",
      ]}
    />
  );
}
