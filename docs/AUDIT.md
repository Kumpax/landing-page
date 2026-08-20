# Audit technique — Landing Page KumpaX

Date de l'audit initial : 2026-07-27
Dernière mise à jour : 2026-08-18 (formulaire de contact branché à Resend via une nouvelle API dédiée `server/` — voir §4.1, §3, §6, §7)
Méthode : lecture intégrale du code physique du dépôt.

## 1. Résumé exécutif

Le projet est un **export brut de Figma Make** ("Premium SaaS Showcase Website") à l'origine. Il contient désormais une landing page fonctionnelle et entièrement rédigée en français pour KumpaX (hero avec carte de présence Afrique animée — pays affichés, plus villes —, section confiance "Pour KumpaX", méthode de travail "Notre approche", 4 produits, domaines d'expertise, Odoo, chiffres clés animés, contact, footer), débarrassée du scaffold shadcn/ui inutilisé, et **prête à être conteneurisée pour le déploiement**. La section "Notre équipe" a été retirée le 2026-08-12 (voir `docs/HISTORIQUE.md`) — les données `TEAM` fictives n'existent plus dans le code.

État actuel :

- ✅ SEO : `noindex, nofollow` retiré, canonical + Open Graph + Twitter Card ajoutés, `robots.txt`/`sitemap.xml` créés.
- ✅ Coordonnées de contact harmonisées (un seul email, TODO explicite sur le téléphone placeholder, liens sociaux morts retirés).
- ✅ Code mort et dépendances inutilisées **nettoyés** (voir section 3) — `node_modules` et le bundle CSS ont considérablement réduit.
- ✅ Lockfile racine régénéré le 2026-08-18 (`npm i`) après avoir constaté sa disparition plus tôt dans la journée.
- ✅ `docker/nginx.conf` — **manquant physiquement** jusqu'au 2026-08-18 (le dossier `docker/` n'existait pas du tout, malgré les références dans `Dockerfile`/`docker-compose.yml`/`CLAUDE.md`), recréé et testé en conditions réelles ce jour (`docker compose up -d --build` → conteneur `healthy`, caching `/assets/` immutable vérifié par `curl`).
- ✅ **Dockerisation** : `Dockerfile` multi-stage (build Node → nginx), `docker-compose.yml`, `docker/nginx.conf`, testés en conditions réelles (`docker build` + `docker run` + `curl`).
- ✅ Animations retravaillées (scroll-reveal, micro-interactions, motif signature sur la carte du hero, bande de logos défilante) — CSS natif, `prefers-reduced-motion` respecté partout.
- ✅ **Formulaire de contact branché** à un vrai service d'envoi (Resend, via une API Express dédiée `server/`, testée en conditions réelles avec `docker compose up -d --build` — les 2 conteneurs `healthy`, `/api/contact` atteint via nginx) — validation serveur, honeypot anti-spam, rate limiting, gestion d'erreur explicite. ⚠️ **`RESEND_API_KEY` reste à fournir** (compte Resend à créer par l'utilisateur) avant que les emails partent réellement — voir section 4.1.
- 🔴 Toujours pas de dépôt git → aucun historique, aucune sauvegarde versionnée.
- Aucun test, lint, ou vérification de types dans le script de build.

Rien de cela n'empêche de tester le site en local (`npm i && npm run dev`, ou `docker compose up -d --build` pour la stack complète) ou de le déployer, mais le projet n'est pas encore prêt pour une mise en production réelle tant que `RESEND_API_KEY` n'est pas fournie et qu'aucun historique git n'existe.

## 2. Stack technique observée

| Élément | Constat |
|---|---|
| Framework | React 18.3.1 — en `dependencies` directe (déplacée depuis `peerDependencies` lors du nettoyage du 2026-07-27 : plus aucune autre dépendance ne la tirait en tant que peer une fois MUI/Radix retirés) |
| Build | Vite 6.3.5 + `@vitejs/plugin-react` + `@tailwindcss/vite` |
| CSS | Tailwind CSS 4 (`src/styles/tailwind.css`, `theme.css`, `fonts.css`) via variables CSS (`--primary`, `--background`, etc. dans `theme.css`) |
| TypeScript | Toujours **aucun `tsconfig.json` pour l'app** (`vite build` reste une transpilation esbuild seule, sans vérification de types sur `App.tsx`/`main.tsx`/etc.). Depuis le 2026-08-18, `tsconfig.i18n.json` type-check strictement `src/i18n/fr.ts`+`en.ts` (`npm run typecheck:i18n`, exécuté avant `vite build` dans `npm run build`) — scope volontairement limité à ces deux fichiers pour garantir que `en.ts` reste `typeof fr` sans faire dépendre le build du reste de l'app, jamais type-checkée jusqu'ici |
| Gestionnaire de paquets | `pnpm-workspace.yaml` présent mais le projet est historiquement installé/buildé avec **npm** — incohérence à noter : soit retirer `pnpm-workspace.yaml`, soit migrer réellement vers pnpm. `package-lock.json` régénéré le 2026-08-18 après avoir disparu du dossier (voir `docs/HISTORIQUE.md`) |
| Linting/formatage | Aucun (`.eslintrc`, `prettier.config`, etc. absents) |
| Tests | Aucun framework de test configuré |
| Contrôle de version | **Aucun dépôt git initialisé** dans ce dossier |
| Backend (`server/`) | Node + Express 4, `resend` (SDK officiel) — projet npm séparé (son propre `package.json`/`package-lock.json`/`Dockerfile`), aucun lien de dépendance avec le front. Un seul rôle : `POST /api/contact` (voir §4.1). Pas de TypeScript ni de tests côté API non plus. |

## 3. Architecture du code

```
src/
  main.tsx              → monte <App /> dans #root
  app/
    App.tsx              → COMPOSANT UNIQUE (~1600 lignes) : toute la page
  styles/
    index.css  → importe fonts.css + tailwind.css + theme.css
    theme.css   → tokens de couleur/design (palette KumpaX : #1234B0, #3B5BFF, #22D3EE...)
    fonts.css, tailwind.css → tokens d'animation (.reveal, .marquee-*, .map-*, prefers-reduced-motion)
public/
  robots.txt, sitemap.xml → servis tels quels par Vite/nginx à la racine
  kumpax-logo.png → logo réel de la marque, version couleur (fond blanc retiré, puis recadré sur la silhouette visible le 2026-08-12) — utilisé dans le header (`Logo` sans prop `light`)
  kumpax-logo-blue.png → variante bleu (#3B5BFF)→blanc à contraste étiré du même logo (générée le 2026-08-12, remplace une première version noir-blanc ; recadrée comme l'original), utilisée dans le footer (`<Logo light />`) pour rester lisible sur fond sombre tout en gardant une teinte de marque
server/
  index.js       → API Express : POST /api/contact (validation, honeypot, rate limit, envoi Resend), GET /health
  package.json, package-lock.json → dépendances propres à l'API (express, resend), indépendantes du front
  Dockerfile, .dockerignore → image Node dédiée (voir docker-compose.yml)
Dockerfile, docker-compose.yml, .dockerignore, docker/nginx.conf → déploiement du front + proxy /api/ vers server/ (voir CLAUDE.md)
.env.example → variables pour server/ (RESEND_API_KEY, RESEND_FROM, CONTACT_TO) — copier en .env, jamais commis
```

**`guidelines/Guidelines.md`** (constaté le 2026-08-18) : n'est plus le template vierge décrit lors des audits précédents — contient désormais un design system complet pour un « hub KumpaX » (page mère de groupe, redirigeant vers des filiales/produits comme KumpaStore, bilingue FR/EN, tokens couleur/typo, composants UI détaillés). Ce document décrit une architecture de site sensiblement différente de l'implémentation actuelle d'`App.tsx` (page unique tout-en-un, en français uniquement, sans notion de filiales séparées ni de sélecteur de langue) — à traiter comme une direction produit envisagée, pas comme une spec de l'état actuel du code. Aucune action de code n'a été prise sur ce point ; signalé ici pour que la prochaine session en tienne compte si une refonte structurelle est demandée.

### 3.0 Système d'animation

`App.tsx` définit deux composants réutilisés dans toutes les sections : `Reveal` (fade-in + translateY au scroll via IntersectionObserver, prop `delayMs` pour les cascades) et `AnimatedStat` (compteur numérique animé). Le motif "signature" du site (voir `docs/HISTORIQUE.md`, suite 11) est un signal animé qui voyage le long des lignes de connexion de la carte du hero (`.map-connection`/`.map-ping` dans `tailwind.css`). `prefers-reduced-motion` est respecté à deux niveaux partout : un garde-fou global dans `tailwind.css` (neutralise transitions/animations) et une vérification `matchMedia` explicite dans chaque composant animé en JS.

### 3.1 Monolithe `App.tsx`

Toute la page (navbar, hero, section confiance "Pour KumpaX", méthode de travail "Notre approche", 4 blocs produits avec mock UI dessinées à la main en JSX/SVG, domaines d'expertise, section Odoo, chiffres clés animés, formulaire de contact, footer) est dans un seul fichier de composant. Toujours pas un bug en soi, mais la maintenabilité continue de se dégrader à mesure que le fichier grossit. La section "Notre équipe" (et les données `TEAM` associées) a été retirée le 2026-08-12.

**Recommandation** : si le projet doit continuer à évoluer, découper `App.tsx` en composants par section (`Hero.tsx`, `ProductsSection.tsx`, `ApproachSection.tsx`, `ContactForm.tsx`, `Footer.tsx`) et déplacer les données (`PRODUCTS`, `APPROACH_STEPS`, `IMPACT_STATS`, etc.) dans un fichier `data.ts`. Ce point reste ouvert.

### 3.2 Code mort — ✅ nettoyé le 2026-07-27

Les éléments suivants, identifiés lors de l'audit initial comme non référencés par `App.tsx`, ont été supprimés (vérifié par recherche d'import dans tout `src/` avant suppression, y compris dans les sections ajoutées depuis) :

- `src/app/components/ui/` (48 composants shadcn/ui, dont `accordion.tsx` — confirmé qu'aucune section FAQ n'existe réellement dans le code, malgré une supposition initiale en sens contraire).
- `src/app/components/figma/ImageWithFallback.tsx`.
- `src/imports/image.png`.
- `src/styles/globals.css` (fichier vide, non importé).
- Dossiers `src/app/components/` et `src/imports/` retirés entièrement (devenus vides).

**Dépendances `package.json` retirées** (toutes confirmées inutilisées par recherche d'import) : `@emotion/react`, `@emotion/styled`, `@mui/material`, `@mui/icons-material`, `@popperjs/core`, la totalité de `@radix-ui/*` (y compris `react-accordion`), `canvas-confetti`, `class-variance-authority`, `clsx`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `motion`, `next-themes`, `react-day-picker`, `react-dnd` + `react-dnd-html5-backend`, `react-hook-form`, `react-popper`, `react-resizable-panels`, `react-responsive-masonry`, `react-router`, `react-slick`, `recharts`, `sonner`, `tailwind-merge`, `vaul`.

Dépendances conservées : `react`, `react-dom` (déplacées de `peerDependencies` vers `dependencies` — nécessaire car plus aucune autre dépendance ne déclenchait leur installation automatique en tant que peer une fois les packages ci-dessus retirés), `lucide-react`, `react-icons`, `tw-animate-css`, + tooling `vite`/`@vitejs/plugin-react`/`@tailwindcss/vite`/`tailwindcss`.

**Effet mesuré** : après `npm i` (200 paquets supprimés de `node_modules`) et `npm run build`, le bundle CSS est passé d'environ 105 Ko à ~39 Ko (Tailwind ne scanne plus les classes des composants shadcn/ui supprimés) ; le bundle JS est resté identique (le tree-shaking de Vite excluait déjà ce code mort du bundle final avant le nettoyage).

## 4. Fonctionnalités incomplètes / trompeuses

### 4.1 Formulaire de contact — ✅ branché à Resend, ⚠️ clé API à fournir
`App.tsx` (`handleSubmit`) fait désormais un vrai `POST /api/contact` (JSON, états `sending`/`submitError`/succès gérés explicitement) vers une API Express dédiée (`server/index.js`) qui envoie l'email via [Resend](https://resend.com). Détail complet dans `CLAUDE.md` §Formulaire de contact.

**Pourquoi une API et pas un appel direct au navigateur** : Resend exige une clé secrète côté serveur — l'exposer côté client (`VITE_*`) la rendrait publique dans le bundle JS, utilisable par n'importe qui pour envoyer des emails depuis le compte Resend du client. `server/` est le seul endroit qui détient `RESEND_API_KEY`, jamais exposée au navigateur (proxifiée par nginx sous `/api/`, conteneur `api` jamais publié directement sur l'hôte).

**Fait** : validation serveur (nom/email/message obligatoires, regex email, longueurs max), honeypot anti-spam (`website`, champ invisible côté formulaire), rate limiting en mémoire (5 req/IP/10 min), `replyTo` = email du visiteur (répondre au mail reçu répond au lead), gestion d'erreur bout en bout (bannière rouge dans le formulaire si l'envoi échoue, jamais de faux "Message envoyé !" silencieux comme avant).

**Reste ouvert** : `RESEND_API_KEY` n'est pas encore renseignée (`.env` local à créer depuis `.env.example`, jamais commis) — en attendant, l'API répond 500 et l'utilisateur voit l'erreur (pas de faux succès). `RESEND_FROM` utilise l'adresse sandbox Resend par défaut ; passer à une adresse sur un domaine vérifié (`kumpax.com`) avant mise en production réelle.

### 4.2 SEO — ✅ résolu
`noindex, nofollow` retiré ; canonical, Open Graph, Twitter Card, `robots.txt` et `sitemap.xml` ajoutés. Reste ouvert : `og:image`/`twitter:image` non actifs (TODO commenté dans `index.html`) — le logo réel `public/kumpax-logo.png` existe depuis le 2026-08-12 (recadré à 279×217 le même jour, voir §3 et `docs/HISTORIQUE.md` suite 8), pas au format 1200×630 attendu pour un partage social ; une image dédiée reste à fournir. `<title>` et `<meta name="description">` toujours des résidus Figma Make (en anglais, génériques) non mis à jour.

### 4.3 Coordonnées — ✅ harmonisées
- Email unifié sur `contact@kumpax.com` partout (`hello@kumpax.com` retiré du footer).
- Téléphone : format passé de `+237 6XX XXX XXX` (Cameroun) à `+221 7X XXX XX XX` (Sénégal) le 2026-08-12, à la demande explicite de l'utilisateur — **toujours un placeholder** (aucun vrai numéro fourni), les 3 `TODO` explicites dans le code restent en place (mock UI KumpaCard, section Contact, footer) — reste à fournir le vrai numéro avant mise en production. Voir aussi §4.5 (incohérence géographique).
- Liens réseaux sociaux morts (LinkedIn, X/Twitter, Instagram, tous en `href="#"`) retirés lors de la session du 2026-07-27. L'icône Mail du footer a été conservée mais convertie en lien fonctionnel `mailto:contact@kumpax.com`.
- **2026-08-12** : WhatsApp, Instagram et Facebook réintroduits dans le footer à côté de Mail (icônes de marque via `react-icons/fa` — `FaWhatsapp`, `FaInstagram`, `FaFacebook`), à la demande explicite de l'utilisateur. Contrairement à la première tentative (retirée pour liens `href="#"` morts), ceux-ci sont volontairement en `href="#"` avec un **TODO explicite par lien** (même traitement que le téléphone, décision confirmée avec l'utilisateur) — à brancher sur les vraies URLs/handle avant mise en production.

### 4.4 Pages légales inexistantes
Footer référence "Confidentialité", "CGU", "Mentions légales" — tous en `href="#"`. Aucune page n'existe. À prévoir si mise en ligne réelle (obligation légale d'affichage de mentions légales pour une entreprise).

### 4.5 Incohérence géographique Sénégal / Yaoundé — ✅ résolue le 2026-08-12
Le siège affiché sur la carte du hero (`AfricaMapVisual`, badge "KumpaX · Sénégal"), le téléphone (format sénégalais `+221 7X XXX XX XX`) et l'adresse de la section Contact pointent désormais tous vers le même pays : l'adresse Contact est passée de "Yaoundé, Cameroun" à **"Dakar, Sénégal"** à la demande explicite de l'utilisateur. Plus aucune occurrence de "Yaoundé"/"Cameroun" dans `src/` (vérifié par recherche). La ligne "Vue d'ensemble" de `CLAUDE.md` a aussi été corrigée dans la foulée (entreprise confirmée basée à Dakar, Sénégal) — plus aucune trace de Yaoundé/Cameroun dans le projet.

### 4.6 Favicon absent
Aucun fichier favicon dans le projet, `index.html` n'en référence aucun — les navigateurs retombent sur une requête par défaut `/favicon.ico` qui échoue silencieusement.

## 5. Accessibilité

- Boutons icône (menu burger, réseaux sociaux) ont des `aria-label` — bon point.
- Les nombreux SVG décoratifs (carte Afrique, mock UIs produits) n'ont pas systématiquement `aria-hidden="true"` ; certains ont un `aria-label` (`AfricaMapVisual`), d'autres non. À uniformiser.
- Contrastes : la palette (`#1234B0` sur blanc, texte gris `#4B5163`/`#6B7491` sur fond clair) semble globalement correcte visuellement mais n'a pas été vérifiée avec un outil (Lighthouse/axe).

## 6. Sécurité

- **Formulaire de contact (2026-08-18)** : première surface d'entrée utilisateur réelle du projet, désormais couverte — validation côté serveur (`server/index.js` : champs obligatoires, regex email, longueurs max), honeypot anti-spam (`website`), rate limiting en mémoire (5 req/IP/10 min). Pas de captcha (jugé disproportionné pour ce volume ; à reconsidérer si du spam passe malgré le honeypot).
- `RESEND_API_KEY` vit uniquement côté serveur (`server/`, jamais dans le bundle front `VITE_*`) — point vérifié explicitement lors de l'implémentation, voir CLAUDE.md §Formulaire de contact pour le raisonnement complet.
- `.env` (contient la clé une fois renseignée) est exclu de `.dockerignore` et `.gitignore` — ne jamais la committer ni la coller dans `docs/`/`HISTORIQUE.md`.
- `npm audit` n'a pas pu être exécuté sur le front (pas de `node_modules`/lockfile installés au moment de l'audit initial) — à faire après un premier `npm i`. Pas encore fait non plus sur `server/` (nouveau).

## 7. Recommandations priorisées

| Priorité | Action | Effort | Statut |
|---|---|---|---|
| 🔴 Haute | Renseigner `RESEND_API_KEY` dans `.env` (créer le compte Resend, vérifier le domaine `kumpax.com` pour `RESEND_FROM`) — plomberie déjà en place (`server/`), il ne manque que la clé | Faible | Ouvert (bloqué sur la création du compte par l'utilisateur) |
| 🔴 Haute | Initialiser un dépôt git (`git init`) pour sécuriser l'historique du travail | Faible | Ouvert |
| 🟠 Moyenne | Fournir le vrai numéro de téléphone (remplace les 3 `TODO` dans le code) | Faible | Ouvert |
| 🟠 Moyenne | Fournir les vraies URLs WhatsApp/Instagram/Facebook (footer, 3 `TODO` ajoutés le 2026-08-12) | Faible | Ouvert |
| 🟠 Moyenne | Fournir une image `og:image`/`twitter:image` (1200×630px) | Faible | Ouvert |
| 🟠 Moyenne | Mettre à jour `<title>` et `<meta name="description">` (résidus Figma Make) | Faible | Ouvert |
| 🟠 Moyenne | Ajouter un `tsconfig.json` + intégrer `tsc --noEmit` dans le script `build` pour attraper les erreurs de types | Faible | Ouvert |
| 🟠 Moyenne | Fournir un favicon et le référencer dans `index.html` | Faible | Ouvert |
| 🟡 Basse | Clarifier npm vs pnpm (`pnpm-workspace.yaml` présent mais le projet tourne en npm) | Faible | Ouvert |
| 🟡 Basse | Retirer le plugin `figmaAssetResolver` de `vite.config.ts` (pointe vers `src/assets`, dossier inexistant — résidu inerte de l'export Figma Make) | Faible | Ouvert |
| 🟡 Basse | Découper `App.tsx` en composants par section (fichier encore grossi depuis l'audit initial) | Moyen-Élevé | Ouvert |
| 🟡 Basse | Créer les pages légales (mentions légales, CGU, confidentialité) | Moyen | Ouvert |
| ✅ Fait | Retirer `noindex, nofollow` + ajouter meta SEO (canonical, OG, Twitter, robots.txt, sitemap.xml) | — | Résolu |
| ✅ Fait | Harmoniser les coordonnées (email unique, téléphone signalé, liens sociaux morts retirés) | — | Résolu |
| ✅ Fait | Committer un lockfile (`package-lock.json`) — avait disparu du dossier, régénéré le 2026-08-18 | — | Résolu |
| ✅ Fait | Recréer `docker/nginx.conf` — le dossier `docker/` n'existait pas physiquement, `docker compose up --build` échouait ; recréé et testé en conditions réelles le 2026-08-18 | — | Résolu |
| ✅ Fait | Supprimer les composants shadcn/ui et dépendances inutilisés | — | Résolu |
| ✅ Fait | Dockeriser pour le déploiement (Dockerfile multi-stage + nginx, testé en conditions réelles) | — | Résolu |
| ✅ Fait | Aligner l'incohérence géographique Sénégal (carte hero, téléphone) / Yaoundé (adresse Contact) | — | Résolu |
| ✅ Fait | Retravailler les animations (scroll-reveal, hover, motif signature, bande de logos), `prefers-reduced-motion` partout | — | Résolu |
| ✅ Fait | Aligner `App.tsx` sur les tokens du design system (`theme.css`/`fonts.css`/`Guidelines.md`) — polices h1/h2 forcées en Outfit au lieu de Fraunces, ~35 couleurs dupliquant les tokens en hex codé en dur, champs de formulaire en `bg-white` au lieu de `--input-background`, états focus/actif manquants sur plusieurs boutons — corrigé le 2026-08-18 | — | Résolu |
| ✅ Fait | Brancher le formulaire de contact à un vrai service d'envoi — API Express dédiée (`server/`) + Resend, validation serveur, honeypot, rate limiting, gestion d'erreur explicite, stack complète testée via `docker compose up -d --build` (2 conteneurs `healthy`) le 2026-08-18. Ne manque que `RESEND_API_KEY` (voir ligne 🔴 Haute ci-dessus) | — | Résolu (plomberie) |
