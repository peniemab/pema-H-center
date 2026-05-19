import { ModulePreview } from "@/components/discover/module-preview";
import { discoverNavItems } from "@/lib/discover-navigation";

const moduleItem = discoverNavItems.find((i) => i.href === "/audit")!;

export default function DiscoverAuditPage() {
  return (
    <ModulePreview
      module={moduleItem}
      highlights={[
        "Journal des connexions et des actions sensibles",
        "Historique des modifications sur dossiers patients",
        "Traçabilité des accès par rôle et par utilisateur",
        "Rapports pour conformité et contrôle interne",
      ]}
    />
  );
}
