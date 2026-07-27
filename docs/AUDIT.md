# Audit technique — Landing Page KumpaX

Date de l'audit initial : 2026-07-27
Dernière mise à jour : 2026-07-27 (après nettoyage du code mort et des dépendances inutilisées)
Méthode : lecture intégrale du code physique du dépôt.

## 1. Résumé exécutif

Le projet est un **export brut de Figma Make** ("Premium SaaS Showcase Website"). Il contient une landing page fonctionnelle et déjà rédigée en français pour KumpaX (hero, section confiance, méthode de travail, produits, domaines d'expertise, Odoo, chiffres clés, équipe, contact, footer).

État actuel :

- ✅ SEO : `noindex, nofollow` retiré, canonical + Open Graph + Twitter Card ajoutés, `robots.txt`/`sitemap.xml` créés (voir historique).
- ✅ Coordonnées de contact harmonisées (un seul email, TODO explicite sur le téléphone placeholder, liens sociaux morts retirés).
- ✅ Code mort et dépendances inutilisées **nettoyés** (voir section 3 mise à jour) — `node_modules` et le bundle CSS ont considérablement réduit.
- ✅ Lockfile présent (`package-lock.json`, généré par `npm i`).
- 🔴 Toujours pas de dépôt git → aucun historique, aucune sauvegarde versionnée.
- 🔴 Le formulaire de contact ne fait **toujours rien** (aucun envoi réel) — voir section 4.1, point le plus urgent restant.
- Aucun test, lint, ou vérification de types dans le script de build.

Rien de cela n'empêche de tester le site en local (`npm i && npm run dev`), mais le projet n'est pas encore prêt pour une mise en production réelle (formulaire de contact + git restent bloquants).

## 2. Stack technique observée

| Élément | Constat |
|---|---|
| Framework | React 18.3.1 (peerDependency, pas installée en dépendance directe) |
| Build | Vite 6.3.5 + `@vitejs/plugin-react` + `@tailwindcss/vite` |
| CSS | Tailwind CSS 4 (`src/styles/tailwind.css`, `theme.css`, `fonts.css`) via variables CSS (`--primary`, `--background`, etc. dans `theme.css`) |
| TypeScript | Fichiers `.tsx`/`.ts` présents mais **aucun `tsconfig.json`** au niveau racine — le build (`vite build`) ne fait pas de vérification de types, seulement une transpilation esbuild |
| Gestionnaire de paquets | `pnpm-workspace.yaml` présent mais le projet est en réalité installé/buildé avec **npm** (`package-lock.json` désormais présent, généré le 2026-07-27) — incohérence mineure à noter : soit retirer `pnpm-workspace.yaml`, soit migrer réellement vers pnpm |
| Linting/formatage | Aucun (`.eslintrc`, `prettier.config`, etc. absents) |
| Tests | Aucun framework de test configuré |
| Contrôle de version | **Aucun dépôt git initialisé** dans ce dossier |

## 3. Architecture du code

```
src/
  main.tsx              → monte <App /> dans #root
  app/
    App.tsx              → COMPOSANT UNIQUE (~1600 lignes) : toute la page
  styles/
    index.css  → importe fonts.css + tailwind.css + theme.css
    theme.css   → tokens de couleur/design (palette KumpaX : #1234B0, #3B5BFF, #22D3EE...)
    fonts.css, tailwind.css
```

### 3.1 Monolithe `App.tsx`

Toute la page (navbar, hero, section confiance "Pour KumpaX", méthode de travail "Notre approche", 4 blocs produits avec mock UI dessinées à la main en JSX/SVG, domaines d'expertise, section Odoo, chiffres clés animés, équipe, formulaire de contact, footer) est dans un seul fichier de composant, qui a grossi (~1160 → ~1600 lignes) au fil des sections ajoutées. Toujours pas un bug en soi, mais la maintenabilité continue de se dégrader à mesure que le fichier grossit.

**Recommandation** : si le projet doit continuer à évoluer, découper `App.tsx` en composants par section (`Hero.tsx`, `ProductsSection.tsx`, `ApproachSection.tsx`, `TeamSection.tsx`, `ContactForm.tsx`, `Footer.tsx`) et déplacer les données (`PRODUCTS`, `TEAM`, `APPROACH_STEPS`, `IMPACT_STATS`, etc.) dans un fichier `data.ts`. Ce point reste ouvert.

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

### 4.1 Formulaire de contact non fonctionnel
`App.tsx` (section `#contact`, `handleSubmit`) :
```tsx
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setSubmitted(true);
};
```
Le formulaire affiche un message de succès ("Message envoyé !") **sans jamais envoyer les données** (pas de `fetch`, pas d'API, pas de service d'email type Formspree/Resend). Actuellement, tout visiteur qui remplit le formulaire perd son message et croit qu'il a été transmis. **C'est le point le plus urgent à corriger avant mise en ligne** — c'est trompeur pour l'utilisateur final et fait perdre des leads commerciaux.

### 4.2 SEO — ✅ résolu
`noindex, nofollow` retiré ; canonical, Open Graph, Twitter Card, `robots.txt` et `sitemap.xml` ajoutés. Reste ouvert : `og:image`/`twitter:image` non actifs (aucune image de marque adaptée dans le projet — TODO commenté dans `index.html`), `<title>` et `<meta name="description">` toujours des résidus Figma Make (en anglais, génériques) non mis à jour.

### 4.3 Coordonnées — ✅ harmonisées
- Email unifié sur `contact@kumpax.com` partout (`hello@kumpax.com` retiré du footer).
- Téléphone `+237 6XX XXX XXX` : toujours un placeholder (aucune valeur inventée), mais désormais signalé par un commentaire `TODO` explicite à chacune de ses 3 occurrences dans le code (mock UI KumpaCard, section Contact, footer) — reste à fournir le vrai numéro avant mise en production.
- Liens réseaux sociaux morts (LinkedIn, X/Twitter, Instagram, tous en `href="#"`) retirés. L'icône Mail du footer a été conservée mais convertie en lien fonctionnel `mailto:contact@kumpax.com`.

### 4.4 Pages légales inexistantes
Footer référence "Confidentialité", "CGU", "Mentions légales" — tous en `href="#"`. Aucune page n'existe. À prévoir si mise en ligne réelle (obligation légale d'affichage de mentions légales pour une entreprise).

## 5. Accessibilité

- Boutons icône (menu burger, réseaux sociaux) ont des `aria-label` — bon point.
- Les nombreux SVG décoratifs (carte Afrique, mock UIs produits) n'ont pas systématiquement `aria-hidden="true"` ; certains ont un `aria-label` (`AfricaMapVisual`), d'autres non. À uniformiser.
- Contrastes : la palette (`#1234B0` sur blanc, texte gris `#4B5163`/`#6B7491` sur fond clair) semble globalement correcte visuellement mais n'a pas été vérifiée avec un outil (Lighthouse/axe).

## 6. Sécurité

- Pas d'entrée utilisateur envoyée où que ce soit actuellement (le formulaire ne fait rien), donc pas de surface d'injection active pour l'instant.
- Dès que le formulaire sera branché à un vrai backend/API, prévoir : validation côté serveur, protection anti-spam (honeypot/captcha), limitation de débit.
- `npm audit` n'a pas pu être exécuté (pas de `node_modules`/lockfile installés au moment de l'audit) — à faire après un premier `npm i`.

## 7. Recommandations priorisées

| Priorité | Action | Effort | Statut |
|---|---|---|---|
| 🔴 Haute | Brancher le formulaire de contact à un vrai service d'envoi (email API, backend, ou service tiers type Formspree) | Faible-Moyen | Ouvert |
| 🔴 Haute | Initialiser un dépôt git (`git init`) pour sécuriser l'historique du travail | Faible | Ouvert |
| 🟠 Moyenne | Fournir le vrai numéro de téléphone (remplace les 3 `TODO` dans le code) | Faible | Ouvert |
| 🟠 Moyenne | Fournir une image `og:image`/`twitter:image` (1200×630px) | Faible | Ouvert |
| 🟠 Moyenne | Mettre à jour `<title>` et `<meta name="description">` (résidus Figma Make) | Faible | Ouvert |
| 🟠 Moyenne | Ajouter un `tsconfig.json` + intégrer `tsc --noEmit` dans le script `build` pour attraper les erreurs de types | Faible | Ouvert |
| 🟡 Basse | Clarifier npm vs pnpm (`pnpm-workspace.yaml` présent mais le projet tourne en npm) | Faible | Ouvert |
| 🟡 Basse | Découper `App.tsx` en composants par section (fichier encore grossi depuis l'audit initial) | Moyen-Élevé | Ouvert |
| 🟡 Basse | Créer les pages légales (mentions légales, CGU, confidentialité) | Moyen | Ouvert |
| ✅ Fait | Retirer `noindex, nofollow` + ajouter meta SEO (canonical, OG, Twitter, robots.txt, sitemap.xml) | — | Résolu |
| ✅ Fait | Harmoniser les coordonnées (email unique, téléphone signalé, liens sociaux morts retirés) | — | Résolu |
| ✅ Fait | Committer un lockfile (`package-lock.json` généré par `npm i`) | — | Résolu |
| ✅ Fait | Supprimer les composants shadcn/ui et dépendances inutilisés | — | Résolu |
