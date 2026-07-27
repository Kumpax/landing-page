# CLAUDE.md

Contexte projet pour Claude Code — Landing Page KumpaX.

## Vue d'ensemble

- **Projet** : landing page marketing pour **KumpaX**, entreprise basée à Yaoundé (Cameroun) qui édite 4 SaaS (KumpaX Store, VisitApp, MaxImmo, KumpaCard) et propose des services d'intégration Odoo. Destinée à la mise en production publique sur **kumpax.com**.
- **Origine** : export Figma Make ("Premium SaaS Showcase Website" — voir `README.md` / `ATTRIBUTIONS.md`). Le scaffold shadcn/ui inutilisé et les dépendances mortes ont été nettoyés depuis (voir `docs/HISTORIQUE.md`).
- **Stack** : React 18 + Vite 6 + Tailwind CSS 4 (`@tailwindcss/vite`). Fichiers `.tsx` mais pas de `tsconfig.json` dédié.
- **Déploiement** : `Dockerfile` multi-stage (build Node → sert via nginx), `docker-compose.yml`, config nginx dans `docker/nginx.conf`. Voir section Déploiement ci-dessous.
- **Statut** : pas de dépôt git initialisé, lockfile `package-lock.json` présent (npm), pas de CI/tests/lint.

## Structure du code

- `src/main.tsx` → monte `src/app/App.tsx`.
- `src/app/App.tsx` : **composant unique (~1600 lignes)** qui contient toute la page (navbar, hero, section confiance "Pour KumpaX", méthode "Notre approche", 4 sections produits avec mock UI en JSX/SVG, domaines d'expertise, section Odoo, chiffres clés animés, équipe, formulaire de contact, footer).
- `src/styles/` : `index.css` importe `fonts.css`, `tailwind.css`, `theme.css` (tokens couleur KumpaX : `--primary #1234B0`, `--turquoise #22D3EE`, etc. — toujours utiliser ces tokens plutôt que des couleurs en dur pour toute nouvelle section).
- `guidelines/Guidelines.md` : template vierge jamais rempli.
- `docs/` : documentation de contexte et historique des sessions (voir ci-dessous).
- `Dockerfile`, `docker-compose.yml`, `docker/nginx.conf`, `.dockerignore` : dockerisation pour le déploiement (image finale nginx:alpine, pas de runtime Node).

## Documents de contexte à consulter

- **[`docs/AUDIT.md`](docs/AUDIT.md)** — audit détaillé du code physique : dette technique restante, recommandations priorisées avec statut (résolu/ouvert).
- **[`docs/HISTORIQUE.md`](docs/HISTORIQUE.md)** — journal des sessions Claude Code sur ce projet (à mettre à jour à chaque session significative).

## Points d'attention immédiats (voir `docs/AUDIT.md` §7 pour le détail et le statut à jour)

1. Aucun dépôt git — à envisager avant toute évolution sérieuse du code.
2. Le formulaire de contact (section `#contact`) ne fait qu'un `setSubmitted(true)` local — **aucune donnée n'est réellement envoyée** (pas d'API, pas d'email). Point le plus urgent restant avant une vraie mise en production.
3. Téléphone `+237 6XX XXX XXX` toujours un placeholder — 3 `TODO` explicites dans `App.tsx` (mock UI KumpaCard, section Contact, footer) marquent les endroits à corriger avec le vrai numéro.
4. `og:image`/`twitter:image` non actifs dans `index.html` (commentés) — aucune image de marque adaptée dans le projet, à fournir.
5. `<title>` et `<meta name="description">` dans `index.html` toujours des résidus Figma Make (anglais, génériques) — non corrigés (hors périmètre des tâches SEO traitées jusqu'ici).

## Déploiement (Docker)

```bash
docker build -t kumpax-landing .
docker run -d -p 8080:80 kumpax-landing
# ou : docker compose up -d --build
```

Image finale : `nginx:1.27-alpine` servant `dist/` (pas de runtime Node en prod). Cache long sur `/assets/` (fichiers hashés par Vite), `index.html` jamais caché. HTTPS/TLS non géré ici — attendu délégué à un reverse proxy en amont (Traefik, Coolify, etc. selon l'infra cible, non configurée dans ce dépôt).

## Convention de travail pour les prochaines sessions

- En fin de session significative, ajouter une entrée courte en tête de `docs/HISTORIQUE.md` (date, ce qui a été fait, décisions prises, ce qui reste ouvert).
- Ne pas dupliquer dans `docs/` des informations dérivables du code (structure, conventions) — ça reste dans ce fichier `CLAUDE.md`. `docs/` sert à l'audit et à l'historique des décisions/sessions.
