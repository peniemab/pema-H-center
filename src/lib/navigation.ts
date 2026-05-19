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

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Module pas encore développé */
  disabled?: boolean;
};

export const mainNavItems: NavItem[] = [
  {
    title: "Tableau de bord",
    href: "/hospital",
    icon: LayoutDashboard,
  },
  {
    title: "Accueil & file d'attente",
    href: "/app/accueil",
    icon: ListOrdered,
    disabled: true,
  },
  {
    title: "Patients",
    href: "/app/patients",
    icon: Users,
    disabled: true,
  },
  {
    title: "Pharmacie",
    href: "/app/pharmacie",
    icon: Pill,
    disabled: true,
  },
  {
    title: "Laboratoire",
    href: "/app/laboratoire",
    icon: FlaskConical,
    disabled: true,
  },
  {
    title: "Caisse",
    href: "/app/caisse",
    icon: Wallet,
    disabled: true,
  },
  {
    title: "Comptabilité & rapports",
    href: "/app/comptabilite",
    icon: BarChart3,
    disabled: true,
  },
  {
    title: "Audit & traçabilité",
    href: "/app/audit",
    icon: ShieldCheck,
    disabled: true,
  },
];

export const settingsNavItem: NavItem = {
  title: "Paramètres",
  href: "/app/parametres",
  icon: Settings,
  disabled: true,
};
