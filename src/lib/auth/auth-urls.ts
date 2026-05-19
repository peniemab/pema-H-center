const AUTH_LOCALE = "fr";

/** Connexion Auth0 (écran Universal Login). */
export function buildAuthLoginPath(returnTo?: string): string {
  const params = new URLSearchParams({ ui_locales: AUTH_LOCALE });
  if (returnTo) {
    params.set("returnTo", returnTo);
  }
  return `/auth/login?${params.toString()}`;
}

/**
 * Connexion Auth0 après onboarding / invitation.
 * `prompt=login` : compatible Google (évite l'erreur Universal Login avec screen_hint=signup).
 */
export function buildAuthSignupPath(email?: string): string {
  const params = new URLSearchParams({
    ui_locales: AUTH_LOCALE,
    prompt: "login",
  });
  if (email) {
    params.set("login_hint", email);
  }
  return `/auth/login?${params.toString()}`;
}

function appOrigin(): string {
  return (process.env.APP_BASE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  );
}

/** Déconnexion Auth0 puis retour vers une URL (absolue). */
export function buildAuthLogoutReturnPath(returnPath: string): string {
  const returnTo = returnPath.startsWith("http")
    ? returnPath
    : `${appOrigin()}${returnPath.startsWith("/") ? returnPath : `/${returnPath}`}`;
  return `/auth/logout?${new URLSearchParams({ returnTo }).toString()}`;
}

/**
 * Déconnexion puis /auth/continue-signup (URL fixe à whitelister dans Auth0).
 */
export function buildAuthSignupViaLogoutPath(_email?: string): string {
  return buildAuthLogoutReturnPath("/auth/continue-signup");
}
