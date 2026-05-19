# PEMA H-Center

**PEMA H-Center** est une application **ERP pour hôpitaux** (PWA), construite avec **Next.js 16**, **Auth0** et **Serwist**. Ce dépôt est le portail web d’accès à la plateforme — pas un site vitrine d’établissement de soins.

## Phase 0 — Fondations

- [x] Next.js 16, Auth0, PWA Serwist, charte `brand.ts`

## Phase 1 — Application ERP (référence)

- [x] shadcn/ui + couleurs PEMA
- [x] `/` : entrée minimale (Se connecter), redirect si session
- [x] `/app` : zone protégée + shell (sidebar, header, profil)
- [x] Tableau de bord + navigation modules (placeholders)
- [ ] Rôles Auth0 + invitations (phase suivante)

## Prérequis

- Node.js 18+
- Compte [Auth0](https://auth0.com/) (gratuit)

## Démarrage rapide

```bash
npm install
cp .env.example .env.local
# Renseigner les variables Auth0 dans .env.local
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Configuration Auth0

1. Créer une application **Regular Web Application** dans le [tableau de bord Auth0](https://manage.auth0.com/).
2. Configurer les URLs :
   - **Allowed Callback URLs** : `http://localhost:3000/auth/callback`
   - **Allowed Logout URLs** : `http://localhost:3000`
3. Copier **Domain**, **Client ID** et **Client Secret** dans `.env.local`.
4. Générer `AUTH0_SECRET` :

   ```bash
   openssl rand -hex 32
   ```

### Variables d'environnement

| Variable | Description |
|----------|-------------|
| `AUTH0_SECRET` | Secret de session (32+ caractères) |
| `APP_BASE_URL` | URL de l'app (`http://localhost:3000`) |
| `AUTH0_DOMAIN` | Domaine tenant (`xxx.auth0.com`, sans `https://`) |
| `AUTH0_CLIENT_ID` | Client ID de l'application |
| `AUTH0_CLIENT_SECRET` | Client Secret |
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clé publishable (côté client) |

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement (Turbopack) |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run lint` | ESLint |

## Structure

```
src/
├── app/
│   ├── layout.tsx          # Layout + Auth0Provider + SerwistProvider
│   ├── page.tsx            # Accueil Phase 0
│   ├── manifest.ts         # Web App Manifest
│   ├── sw.ts               # Service worker Serwist
│   ├── serwist/[path]/     # Route handler SW (Turbopack)
│   └── ~offline/           # Page hors ligne
├── components/
│   └── auth-profile.tsx    # UI connexion / profil
├── lib/
│   └── auth0.ts            # Client Auth0
├── app/                    # ERP protégé (dashboard)
└── proxy.ts                # Routes /auth/* (Next.js 16)
```

## Routes Auth0 (SDK v4)

| Route | Action |
|-------|--------|
| `/auth/login` | Connexion |
| `/auth/logout` | Déconnexion |
| `/auth/callback` | Callback OAuth |
| `/auth/profile` | Profil utilisateur (JSON) |

## Prochaines phases (aperçu)

- **Phase 1** : Design system, navigation, pages métier
- **Phase 2** : Rôles et permissions Auth0
- **Phase 3** : Mode hors ligne avancé, notifications push

## Licence

Projet privé — PEMA H-Center.
