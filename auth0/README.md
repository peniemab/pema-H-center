# Auth0 — configuration PEMA H-Center

## Comportement de l’app

| Entrée | Flux |
|--------|------|
| Accueil → Se connecter | `/auth/login` |
| Onboarding / invitation (après formulaire) | Déconnexion → `/auth/continue-signup` → `/auth/login?prompt=login` + cookie |
| Connexion **Google** | Pas de `screen_hint=signup` (incompatible) — choix du compte Google |

Cookies `pema_onboarding_token` / `pema_invite_token` (httpOnly, 2 h).

## Applications → Settings (obligatoire)

Remplacer par ton domaine en production.

| Champ | Valeurs localhost |
|-------|-------------------|
| **Allowed Callback URLs** | `http://localhost:3000/auth/callback` |
| **Allowed Logout URLs** | `http://localhost:3000`, `http://localhost:3000/auth/continue-signup` |
| **Allowed Web Origins** | `http://localhost:3000` |

Sans **`/auth/continue-signup`** dans Logout URLs → erreur **Oops! something went wrong** après le formulaire hôpital.

## Variables `.env.local`

```env
APP_BASE_URL=http://localhost:3000
AUTH0_DOMAIN=dev-xxxxx.us.auth0.com
```

`AUTH0_DOMAIN` = domaine du tenant (ex. `dev-5gsdheqf7xbxaxlb.us.auth0.com`), **sans** `https://`.

## Google (connexion sociale)

1. **Authentication → Social → Google** — activer pour l’application.
2. Alerte **Dev Keys** : normal en dev ; en prod, configurer Client ID/Secret Google Cloud.
3. Après onboarding : utiliser un **compte Google différent** du superadmin (ou fenêtre privée).

## Erreur « Oops! something went wrong »

1. Vérifier **Allowed Callback URLs** et **Allowed Logout URLs** (tableau ci-dessus).
2. Cliquer **See details for this error** sur la page Auth0 — noter le code (`redirect_uri mismatch`, `invalid_request`, etc.).
3. Vérifier `APP_BASE_URL` = l’URL réelle du navigateur (`http://localhost:3000`).
4. **Logs Auth0** : Monitoring → Logs (dernière tentative).

## Sécurité

- Compte Auth0 sans ligne `staff` → `/auth/error?code=no_profile`.
- E-mail Auth0 ≠ e-mail formulaire onboarding → `/auth/error?code=onboarding_email`.
