/**
 * Charte PEMA H-Center — modifiez les textes et couleurs ici.
 */
export const brand = {
  name: "PEMA H-Center",
  shortName: "PEMA",
  productLabel: "ERP pour hôpitaux",
  slogan: "Un logiciel d'hôpital conçu pour faire la différence.",
  tagline: "Un logiciel d'hôpital conçu pour faire la différence.",

  colors: {
    primary: "#0077B6",
    primaryDark: "#023E8A",
    primaryLight: "#90E0EF",
    secondary: "#2A9D8F",
    background: "#F0F7FB",
    surface: "#FFFFFF",
    text: "#1A3A4A",
    textMuted: "#5C7A8A",
    border: "#C5DCE8",
  },

  texts: {
    loginButton: "Se connecter",
    signupButton: "Créer mon compte",
    logoutButton: "Se déconnecter",
    loading: "Vérification de votre session…",
    entryTitle: "PEMA H-Center",
    entrySubtitle:
      "Accès réservé au personnel autorisé de votre établissement.",
    welcomeTitle: "PEMA H-Center",
    welcomeSubtitle:
      "Connectez-vous pour accéder aux modules de gestion de votre établissement.",
    dashboardGreeting: "Tableau de bord",
    dashboardHint:
      "Les modules métier seront activés progressivement sur cette instance.",
    connectedLabel: "Session active",
    connectedHint:
      "Vous êtes connecté à la plateforme de gestion PEMA H-Center.",
    homeBadge: "ERP sécurisé",
    offlineTitle: "Connexion indisponible",
    offlineMessage:
      "Impossible de joindre PEMA H-Center. Vérifiez votre connexion réseau, puis réessayez.",
    footer:
      "PEMA H-Center — ERP pour hôpitaux. Données traitées conformément à la réglementation en vigueur.",
    discoverBadge: "Mode découverte",
    discoverHint:
      "Parcourez les modules sans connexion. Aucune donnée réelle n'est affichée.",
    obtainAccessButton: "Obtenir l'accès",
    noHospitalTitle: "Aucun établissement rattaché",
    noHospitalDescription:
      "Votre compte est actif, mais vous n'appartenez à aucun hôpital. Contactez le responsable de votre établissement ou PEMA H-Center pour recevoir un lien d'invitation.",
    modulePreviewLocked:
      "Disponible après invitation — consultation uniquement en mode découverte.",
  },
} as const;

import {
  buildAuthLoginPath,
  buildAuthSignupPath,
  buildAuthSignupViaLogoutPath,
} from "@/lib/auth/auth-urls";

/** Auth0 : connexion ou inscription (Universal Login). */
export const authLoginUrl = buildAuthLoginPath();

export function authSignupUrl(email?: string) {
  return buildAuthSignupPath(email);
}

/** Inscription après formulaire : déconnexion puis Auth0 signup (évite session superadmin). */
export function authSignupViaLogoutUrl(email?: string) {
  return buildAuthSignupViaLogoutPath(email);
}
