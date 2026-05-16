import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  Pill,
  FlaskConical,
  Wallet,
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
    href: "/app",
    icon: LayoutDashboard,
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
];

export const settingsNavItem: NavItem = {
  title: "Paramètres",
  href: "/app/parametres",
  icon: Settings,
  disabled: true,
};
