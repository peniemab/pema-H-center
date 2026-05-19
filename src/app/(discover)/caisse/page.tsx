import { ModulePreview } from "@/components/discover/module-preview";
import { discoverNavItems } from "@/lib/discover-navigation";

const moduleItem = discoverNavItems.find((i) => i.href === "/caisse")!;

export default function DiscoverCaissePage() {
  return (
    <ModulePreview
      module={moduleItem}
      highlights={[
        "Facturation des actes",
        "Paiements et reçus",
        "Suivi des impayés",
        "Rapports journaliers",
      ]}
    />
  );
}
