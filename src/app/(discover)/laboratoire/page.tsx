import { ModulePreview } from "@/components/discover/module-preview";
import { discoverNavItems } from "@/lib/discover-navigation";

const moduleItem = discoverNavItems.find((i) => i.href === "/laboratoire")!;

export default function DiscoverLaboratoirePage() {
  return (
    <ModulePreview
      module={moduleItem}
      highlights={[
        "Demandes d'analyses",
        "Prélèvements et statuts",
        "Résultats et validation",
        "Connexion aux équipements",
      ]}
    />
  );
}
