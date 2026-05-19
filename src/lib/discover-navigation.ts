import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  ListOrdered,
  Users,
  Pill,
  FlaskConical,
  Wallet,
  ShieldCheck,
  BarChart3,
  Settings,
} from "lucide-react";

export type DiscoverNavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description: string;
};

export const discoverNavItems: DiscoverNavItem[] = [
  {
    title: "Tableau de bord",
    href: "/",
    icon: LayoutDashboard,
    description: "Vue d'ensemble de l'activité de l'établissement.",
  },
  {
    title: "Accueil & file d'attente",
    href: "/accueil",
    icon: ListOrdered,
    description: "Réception, tickets, orientation et appels patients.",
  },
  {
    title: "Patients",
    href: "/patients",
    icon: Users,
    description: "Dossiers patients, admissions et suivi.",
  },
  {
    title: "Pharmacie",
    href: "/pharmacie",
    icon: Pill,
    description: "Stocks, prescriptions et dispensation.",
  },
  {
    title: "Laboratoire",
    href: "/laboratoire",
    icon: FlaskConical,
    description: "Demandes d'analyses et résultats.",
  },
  {
    title: "Caisse",
    href: "/caisse",
    icon: Wallet,
    description: "Facturation et encaissements.",
  },
  {
    title: "Comptabilité & rapports",
    href: "/comptabilite",
    icon: BarChart3,
    description: "Recettes, impayés, exports et indicateurs de gestion.",
  },
  {
    title: "Audit & traçabilité",
    href: "/audit",
    icon: ShieldCheck,
    description: "Journal des actions, accès aux dossiers et conformité.",
  },
];

export const discoverSettingsNav: DiscoverNavItem = {
  title: "Paramètres",
  href: "/parametres",
  icon: Settings,
  description: "Configuration de l'établissement et des préférences.",
};
