/**
 * Charte PEMA H-Center — modifiez les textes et couleurs ici.
 *
 * PEMA H-Center = application ERP pour hôpitaux (pas un établissement de soins).
 *
 * Page de connexion Auth0 : Dashboard → Branding → Universal Login
 * Copiez `colors.primary` et `colors.primaryDark` pour harmoniser l’écran de login.
 */
export const brand = {
  name: "PEMA H-Center",
  shortName: "PEMA",
  /** Sous-titre produit (header, manifest) */
  productLabel: "ERP pour hôpitaux",
  /** Phrase de présentation officielle */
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
  },
} as const;

/** Paramètres Auth0 pour l’écran de connexion en français */
export const authLoginUrl = `/auth/login?${new URLSearchParams({
  ui_locales: "fr",
}).toString()}`;
