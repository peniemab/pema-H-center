import { ModulePreview } from "@/components/discover/module-preview";
import { discoverNavItems } from "@/lib/discover-navigation";

const moduleItem = discoverNavItems.find((i) => i.href === "/pharmacie")!;

export default function DiscoverPharmaciePage() {
  return (
    <ModulePreview
      module={moduleItem}
      highlights={[
        "Stock et seuils d'alerte",
        "Ordonnances et dispensation",
        "Inventaire par service",
        "Traçabilité des lots",
      ]}
    />
  );
}
