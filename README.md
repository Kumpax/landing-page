# KumpaX — Landing Page

Landing page marketing pour **KumpaX**, éditeur de 4 solutions SaaS (KumpaX Store, VisitApp, MaxImmo, KumpaCard) et intégrateur Odoo, présent au Sénégal, en Gambie, en Guinée et en RD Congo.

Basée à l'origine sur un export Figma Make ("Premium SaaS Showcase Website"), depuis largement nettoyée et retravaillée — voir `docs/HISTORIQUE.md` pour le détail complet des sessions, et `docs/AUDIT.md` pour l'état technique du projet.

## Développement local

```bash
npm i
npm run dev
```

Le formulaire de contact appelle `/api/contact` — pour le tester en local, lancer aussi l'API en parallèle (voir ci-dessous) : Vite proxifie automatiquement `/api` vers `http://localhost:3001`.

```bash
cd server
npm i
cp ../.env.example ../.env   # puis renseigner RESEND_API_KEY, voir CLAUDE.md
node --env-file=../.env index.js
```

## Build de production

```bash
npm run build
```

Génère les fichiers statiques dans `dist/`.

## Déploiement (Docker)

```bash
cp .env.example .env   # renseigner RESEND_API_KEY avant de démarrer, voir CLAUDE.md
docker compose up -d --build
```

Deux services : le site (nginx, image finale ~40 Mo, pas de runtime Node en production) et une petite API (`server/`, Node) qui envoie les emails du formulaire de contact via Resend — jamais exposée directement, uniquement joignable via `/api/` sur le même port que le site. Voir `CLAUDE.md` pour le détail de la configuration (cache, en-têtes de sécurité, healthcheck, formulaire de contact).

## Documentation

- [`CLAUDE.md`](CLAUDE.md) — vue d'ensemble du projet et de la stack, pour reprendre le contexte rapidement.
- [`docs/AUDIT.md`](docs/AUDIT.md) — audit technique : dette restante, recommandations priorisées avec statut.
- [`docs/HISTORIQUE.md`](docs/HISTORIQUE.md) — journal détaillé de toutes les sessions de développement.
