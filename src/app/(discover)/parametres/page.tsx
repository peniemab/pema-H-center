import { ModulePreview } from "@/components/discover/module-preview";
import { discoverSettingsNav } from "@/lib/discover-navigation";

export default function DiscoverParametresPage() {
  return (
    <ModulePreview
      module={discoverSettingsNav}
      highlights={[
        "Profil de l'établissement",
        "Logo et identité visuelle",
        "Préférences des modules",
        "Gestion des accès équipe",
      ]}
    />
  );
}
