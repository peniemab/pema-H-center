# Scripts SQL — Supabase (SQL Editor)

Dossier à utiliser **manuellement** dans le dashboard Supabase :

**Project → SQL → New query** → copier-coller un fichier → **Run**.

## Ordre d’exécution (projet neuf)

| Fichier | Quand | Description |
|---------|--------|-------------|
| `01_schema_socle.sql` | **Une fois** sur base vide | Tables, enums, index, RLS |
| `02_superadmin_manuel.sql` | Après 1ère connexion Auth0 | Votre compte plateforme (`superadmin`) |

Ne pas exécuter `01` deux fois sur la même base (erreurs « already exists »).

## Base déjà partiellement créée ?

Dans **Table Editor**, supprimez d’abord (si présentes) :

`hospital_onboarding_tokens`, `invitations`, `staff`, `hospitals`

Puis relancez `01_schema_socle.sql`.

## Inscription Auth0 (option propre)

Voir [`../../auth0/README.md`](../../auth0/README.md) : signup uniquement via liens onboarding / invitation.

## Vérification locale

```bash
npm run db:verify
```

Prérequis `.env.local` : `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`.

## Dossier `../migrations/`

Anciens fichiers historiques / alignements ; pour une install manuelle, **utilisez seulement `supabase/sql/`** ci-dessus.
