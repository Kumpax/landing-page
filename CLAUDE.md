# CLAUDE.md

Contexte projet pour Claude Code — Landing Page KumpaX.

## Vue d'ensemble

- **Projet** : landing page marketing pour **KumpaX**, entreprise basée à Dakar (Sénégal) qui édite 4 SaaS (KumpaX Store, VisitApp, MaxImmo, KumpaCard) et propose des services d'intégration Odoo. Destinée à la mise en production publique sur **kumpax.com**.
- **Origine** : export Figma Make ("Premium SaaS Showcase Website" — voir `README.md` / `ATTRIBUTIONS.md`). Le scaffold shadcn/ui inutilisé et les dépendances mortes ont été nettoyés depuis (voir `docs/HISTORIQUE.md`).
- **Stack** : React 18 + Vite 6 + Tailwind CSS 4 (`@tailwindcss/vite`). Fichiers `.tsx`, toujours pas de `tsconfig.json` racine pour l'app elle-même (transpilation esbuild seule, sans vérification de types) — seul `src/i18n/` a son propre `tsconfig.i18n.json` typé strictement (voir section i18n ci-dessous).
- **Backend** : une petite API Express dédiée (`server/`) existe désormais, uniquement pour le formulaire de contact (voir section dédiée ci-dessous) — le reste du site reste 100% statique.
- **Déploiement** : `Dockerfile` multi-stage (build Node → sert via nginx) pour le front, `server/Dockerfile` pour l'API, orchestrés ensemble par `docker-compose.yml`, config nginx dans `docker/nginx.conf` (sert le statique + proxifie `/api/`). Voir section Déploiement ci-dessous.
- **Statut** : pas de dépôt git initialisé, lockfile `package-lock.json` présent (npm — régénéré le 2026-08-18 après avoir disparu du dossier), pas de CI/tests/lint.

## Structure du code

- `src/main.tsx` → monte `src/app/App.tsx`.
- `src/app/App.tsx` : **composant unique (~1700 lignes)** qui contient toute la page (navbar, hero, section confiance "Pour KumpaX", méthode "Notre approche", 4 sections produits avec mock UI en JSX/SVG, domaines d'expertise, section Odoo, chiffres clés animés, formulaire de contact, footer). Pas de section "Équipe" (retirée le 2026-08-12). Depuis le 2026-08-18, ne contient plus aucun texte affiché en dur — tout vient de `src/i18n/` (voir section dédiée ci-dessous) ; les tableaux de données restants dans `App.tsx` (`PRODUCTS_BASE`, `TRUST_ICONS`, etc.) ne portent que le langue-agnostique (icônes, couleurs, id, nombres).
- **Bandeaux de couture (`SeamBanner`)** : 5 bandeaux obliques typographiques entre les segments de la section Solutions/Prestations/Contact — entre chaque solution (3 coutures), de "Domaines d'expertise" vers "Prestations" (Odoo) et de "Impact" vers "Contact" (2 coutures). Chaque bandeau annonce le segment qui suit *réellement* dans le flux du DOM — c'est pourquoi les coutures 4/5 ne sont pas directement entre un produit et Prestations/Contact : "Domaines d'expertise" et "Impact" existent toujours et n'ont volontairement pas de couture dédiée (non spécifié). Style par couture dans `SEAM_STYLES` (angle, fond, couleurs — langue-agnostique), texte dans `t.seams[i].keywords` (`src/i18n/`). Défilement très lent (`.seam-*-marquee-track` dans `tailwind.css`, ~150-190s desktop, 120s mobile via media query — pas de CSS custom property inline, qui battrait la media query en spécificité). `prefers-reduced-motion` fige le défilement (pattern déjà établi, voir section Animations ci-dessous).
- `src/i18n/` : **provider FR/EN maison**. `fr.ts` est la source de vérité (forme de référence) ; `en.ts` est typé `const en: typeof fr = {...}` — toute clé manquante, renommée ou en trop y casse la compilation (`npm run typecheck:i18n`, wiré dans `npm run build` avant `vite build`, scope volontairement limité à ces deux fichiers via `tsconfig.i18n.json` — le reste de l'app n'est pas type-checké, voir ci-dessus). `LocaleProvider.tsx` expose `useLocale()` (`{ locale, setLocale, t }`) via un contexte React monté dans `src/main.tsx` ; persiste le choix dans `localStorage` (`kumpax-locale`) et synchronise `document.documentElement.lang`. Sélecteur segmenté FR|EN dans le header (`LangSwitch` dans `App.tsx`, dupliqué desktop/menu mobile). Toggle 100% client-side, une seule URL sert les deux langues (pas de routeur) — `index.html` ne porte donc qu'un `hreflang="x-default"` auto-référent, décision prise sciemment (pas de `hreflang="fr"`/`"en"` légitimes sans URLs distinctes).
- `src/styles/` : `index.css` importe `fonts.css`, `tailwind.css`, `theme.css` (tokens couleur KumpaX : `--primary #1234B0`, `--turquoise #22D3EE`, etc. — toujours utiliser ces tokens plutôt que des couleurs en dur pour toute nouvelle section).
- `guidelines/Guidelines.md` : n'est plus un template vierge — contient désormais un design system complet pour un **hub KumpaX** (page mère de groupe redirigeant vers les filiales/produits, bilingue FR/EN, tokens couleur/typo, composants UI). Vision plus large que l'implémentation actuelle d'`App.tsx` (page unique en français, sans redirection vers des sites filiales séparés) — à traiter comme référence de direction future, pas comme description de l'état actuel du code.
- `docs/` : documentation de contexte et historique des sessions (voir ci-dessous).
- `server/` : API Node/Express minimale et isolée (son propre `package.json`/`package-lock.json`/`Dockerfile`) — un seul rôle, `POST /api/contact` qui envoie l'email via Resend. Ne pas y ajouter de logique métier plus large (auth, autre formulaire...) sans repenser l'architecture d'abord.
- `Dockerfile`, `docker-compose.yml`, `docker/nginx.conf`, `.dockerignore` : dockerisation du front (image finale nginx:alpine, pas de runtime Node côté front). `.env.example`/`.env` : configuration de `server/` (voir section Formulaire de contact).

## Documents de contexte à consulter

- **[`docs/AUDIT.md`](docs/AUDIT.md)** — audit détaillé du code physique : dette technique restante, recommandations priorisées avec statut (résolu/ouvert).
- **[`docs/HISTORIQUE.md`](docs/HISTORIQUE.md)** — journal des sessions Claude Code sur ce projet (à mettre à jour à chaque session significative).

## Points d'attention immédiats (voir `docs/AUDIT.md` §7 pour le détail et le statut à jour)

1. Aucun dépôt git — à envisager avant toute évolution sérieuse du code.
2. Le formulaire de contact (section `#contact`) est câblé à une vraie API (`server/`, Resend) depuis le 2026-08-18 — **mais `RESEND_API_KEY` n'est pas encore renseignée** (`.env` local, pas commis) : tant qu'elle est vide, l'API répond 500 et l'utilisateur voit le message d'erreur du formulaire. Voir section dédiée ci-dessous.
3. Téléphone `+221 7X XXX XX XX` (format sénégalais depuis le 2026-08-12) toujours un placeholder — 3 `TODO` explicites dans `App.tsx` (mock UI KumpaCard, section Contact, footer) marquent les endroits à corriger avec le vrai numéro.
4. `og:image`/`twitter:image` non actifs dans `index.html` (commentés) — le logo réel (`public/kumpax-logo.png`, recadré à 279×217 le 2026-08-12) existe mais n'est pas au format attendu pour un partage social (1200×630 recommandé) ; une image dédiée reste à fournir.
5. `<title>` et `<meta name="description">` dans `index.html` toujours des résidus Figma Make (anglais, génériques) — non corrigés (hors périmètre des tâches SEO traitées jusqu'ici).
6. Favicon absent — aucun fichier, aucune référence dans `index.html`.

## Formulaire de contact (`server/`, Resend)

- `App.tsx` (`handleSubmit`) fait un `POST /api/contact` (chemin relatif, jamais d'URL absolue — voir pourquoi ci-dessous) avec `{ nom, entreprise, email, telephone, sujet, message, website }`. États gérés explicitement : `sending` (bouton en spinner, `Loader2` désactivé sous `prefers-reduced-motion` dans `tailwind.css`), `submitError` (bannière rouge au-dessus des champs, `role="alert"`), succès (écran de remerciement existant, inchangé).
- `website` est un **honeypot** : champ invisible (hors écran, pas `display:none`) que seuls des bots remplissent. S'il est non vide, l'API répond succès sans rien envoyer — ne pas le supprimer en pensant que c'est un champ mort.
- **Pourquoi une API et pas un appel direct à Resend depuis le navigateur** : Resend exige une clé secrète côté serveur (l'exposer dans le bundle JS via `VITE_*` la rendrait publique et utilisable par n'importe qui). `server/` est donc le seul endroit qui détient `RESEND_API_KEY`.
- `server/index.js` : validation (nom/email/message obligatoires, regex email, longueurs max), rate limiting en mémoire (5 requêtes / IP / 10 min — suffisant pour ce volume, pas besoin de Redis), puis `resend.emails.send(...)` vers `CONTACT_TO` avec `replyTo` = l'email du visiteur (répondre au mail reçu répond directement au lead).
- **Configuration** : copier `.env.example` → `.env` à la racine (jamais commis, requis même avec des valeurs vides — `docker compose` refuse de démarrer sans ce fichier) puis renseigner `RESEND_API_KEY` (dashboard Resend → API Keys). `RESEND_FROM` doit pointer vers un domaine vérifié dans le compte Resend pour fonctionner en production ; l'adresse sandbox par défaut (`onboarding@resend.dev`) fonctionne sans vérification, utile pour tester la chaîne complète en attendant.
- **Routage** : `docker/nginx.conf` proxifie `/api/` vers le conteneur `api` (réseau interne docker compose, jamais exposé directement sur l'hôte) — le navigateur ne voit qu'une requête même origine, pas de CORS à gérer. En dev (`npm run dev`), `vite.config.ts` fait le même proxy vers `http://localhost:3001` — donc `node server/index.js` doit tourner en parallèle pour tester le formulaire en local hors Docker.

## Animations (voir `docs/AUDIT.md` §3.0 et `docs/HISTORIQUE.md` suites 11-12 pour le détail)

Deux composants réutilisables dans `App.tsx` : `Reveal` (fade-in + translateY au scroll, prop `delayMs` pour les cascades) et `AnimatedStat` (compteur numérique). Motif signature : un signal animé voyage le long des lignes de connexion de la carte du hero. Toute nouvelle section devrait réutiliser `Reveal` plutôt que réinventer un mécanisme d'apparition. `prefers-reduced-motion` est géré à la fois globalement (`src/styles/tailwind.css`) et via `matchMedia` dans chaque composant animé — les deux niveaux doivent rester synchronisés si une nouvelle animation est ajoutée. Toute boucle infinie (comme `.animate-spin` du bouton d'envoi du formulaire) doit être explicitement neutralisée dans le bloc `@media (prefers-reduced-motion: reduce)` plutôt que de compter sur le seul garde-fou global (`animation-duration: 0.01ms`) — une boucle accélérée à cette vitesse clignote au lieu d'être figée.

## Déploiement (Docker)

```bash
cp .env.example .env   # puis renseigner RESEND_API_KEY (voir section Formulaire de contact)
docker compose up -d --build
```

Deux services : `kumpax-landing` (nginx:1.27-alpine servant `dist/`, pas de runtime Node côté front) et `api` (Node, `server/`, l'unique détenteur de `RESEND_API_KEY`). Cache long sur `/assets/` (fichiers hashés par Vite), `index.html` jamais caché, `/api/` proxifié vers `api` — config dans `docker/nginx.conf` (recréé le 2026-08-18, avait disparu du dossier, voir `docs/HISTORIQUE.md`). Stack complète (2 services) testée en conditions réelles le 2026-08-18 (`docker compose up -d --build` → les deux conteneurs `healthy`, `/api/contact` atteint via le port 8080 exposé par nginx). HTTPS/TLS non géré ici — attendu délégué à un reverse proxy en amont (Traefik, Coolify, etc. selon l'infra cible, non configurée dans ce dépôt).

## Convention de travail pour les prochaines sessions

- En fin de session significative, ajouter une entrée courte en tête de `docs/HISTORIQUE.md` (date, ce qui a été fait, décisions prises, ce qui reste ouvert).
- Ne pas dupliquer dans `docs/` des informations dérivables du code (structure, conventions) — ça reste dans ce fichier `CLAUDE.md`. `docs/` sert à l'audit et à l'historique des décisions/sessions.
