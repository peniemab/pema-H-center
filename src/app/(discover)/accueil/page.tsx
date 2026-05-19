import { ModulePreview } from "@/components/discover/module-preview";
import { discoverNavItems } from "@/lib/discover-navigation";

const moduleItem = discoverNavItems.find((i) => i.href === "/accueil")!;

export default function DiscoverAccueilPage() {
  return (
    <ModulePreview
      module={moduleItem}
      highlights={[
        "Création de tickets par service (consultation, labo, urgence)",
        "Priorisation des patients urgents",
        "Appel du patient suivant par guichet ou service",
        "Statuts : en attente, appelé, orienté, absent, terminé",
      ]}
    />
  );
}
