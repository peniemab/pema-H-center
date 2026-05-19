import { ModulePreview } from "@/components/discover/module-preview";
import { discoverNavItems } from "@/lib/discover-navigation";

const moduleItem = discoverNavItems.find((i) => i.href === "/patients")!;

export default function DiscoverPatientsPage() {
  return (
    <ModulePreview
      module={moduleItem}
      highlights={[
        "Fiche patient et antécédents",
        "Admissions et sorties",
        "Historique des consultations",
        "Documents et pièces jointes",
      ]}
    />
  );
}
