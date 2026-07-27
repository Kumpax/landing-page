# Historique des sessions — Landing Page KumpaX

Ce fichier consigne, session par session, ce qui a été fait sur ce projet avec Claude Code. Chaque entrée doit rester courte : date, ce qui a été fait, décisions prises, et ce qui reste ouvert.

---

## 2026-07-27 (suite 16) — Annulation de la demande "suite 14" (filigrane Afrique)

**Fait** : à la demande explicite de l'utilisateur ("annule cette requête"), le filigrane Afrique (`AfricaBackdrop`) est revenu exactement à l'état de "suite 13" — fond plein `absolute inset-0 w-full h-full`, `preserveAspectRatio="xMidYMid slice"`, `opacity-[0.05]`, `hidden lg:block` (masqué sous `lg`). Les changements de "suite 14" (ancrage à droite, tailles 85%/70%, opacités 0.10/0.04, affichage sur mobile) sont annulés — **l'entrée "suite 14" ci-dessous reste dans l'historique pour la traçabilité mais ne reflète plus l'état actuel du code.**

**Vérifié** : `npm run build` passe. Le CSS compilé (`index-DhXGaL9W.css`, 40.59 Ko) est identique à celui produit juste après "suite 13", confirmant que le retour en arrière est exact.

---

## 2026-07-27 (suite 15) — "Pourquoi KumpaX" : cascade des cartes ralentie (via skill /frontend-design)

**Fait (`src/app/App.tsx`, section "Pour KumpaX" / eyebrow "Pourquoi KumpaX")** : le décalage entre l'apparition de chaque carte `TRUST_POINTS` au scroll est passé de `delayMs={i * 80}` à `delayMs={i * 150}` — étalement total de 0/80/160/240ms à 0/150/300/450ms. La cascade carte-à-carte est plus perceptible et posée, sans devenir lente pour une grille de 4 éléments. Changement scopé à cette seule section — le composant `Reveal` et sa durée de transition globale (0.7s) restent inchangés partout ailleurs.

**Vérifié** : `npm run build` passe sans erreur.

---

## 2026-07-27 (suite 14) — ⚠️ ANNULÉE (voir "suite 16") — Hero : filigrane Afrique recentré à droite, redimensionné, assombri

**Contexte** : retour en arrière partiel sur la décision de "suite 13" (fond plein `inset-0` uniforme) — l'utilisateur voulait en réalité un élément positionné à droite comme un filigrane contenu, pas un fond qui recouvre toute la largeur de façon uniforme.

**Fait (`AfricaBackdrop` dans `src/app/App.tsx`)** :
- `preserveAspectRatio` repassé de `xMidYMid slice` (qui recadrait la forme pour remplir tout le cadre) à **`xMidYMid meet`** : la silhouette entière reste visible, proportionnée dans sa boîte, plutôt que d'être étirée/recadrée en fond plein.
- **Desktop (`lg:`)** : ancré à droite (`lg:right-0`, `lg:left-auto`, `lg:translate-x-0`), hauteur **85%** de la section (`lg:h-[85%]`) — présence visuelle claire sans dominer. Opacité relevée de `0.05` à **`0.10`** (teinte plus foncée que la version précédente, tout en restant discrète).
- **Mobile/tablette** (sous `lg`) : au lieu d'être complètement masqué (`hidden lg:block` retiré), le filigrane s'affiche désormais **centré** (`left-1/2 -translate-x-1/2`), plus petit (`h-[70%]`) et plus discret (`opacity-[0.04]`) — cohérent avec l'empilement vertical du hero sur petit écran, sans gêner la lecture du texte.
- Le fond général du hero (`bg-white` sur la `<section>`) n'a pas été touché — reste en pleine largeur comme demandé, seule la forme Afrique elle-même est un élément positionné/dimensionné.

**Valeurs choisies (résumé pour validation visuelle)** :
| | Desktop (`lg:`) | Mobile/tablette |
|---|---|---|
| Position | Ancrée à droite | Centrée |
| Hauteur | 85% de la section | 70% de la section |
| Opacité | 0.10 | 0.04 |
| `preserveAspectRatio` | `xMidYMid meet` (forme entière visible, non recadrée) | idem |

**Vérifié** : `npm run build` passe sans erreur.

**Non vérifié visuellement** : capture d'écran automatisée toujours bloquée par le problème d'installation Chromium signalé dans les entrées précédentes (non retenté). À valider en local via `npm run dev` — en particulier si l'opacité 0.10 est jugée trop/pas assez foncée, et si la taille 85%/70% convient.

---

## 2026-07-27 (suite 13) — Hero : filigrane Afrique étendu à toute la section

**Contexte** : demande reformulée en détail pour re-vérifier 4 points sur le hero (focus Dakar, absence de Yaoundé, silhouette Afrique en fond, suppression de la ligne de séparation centrale). Audit du code avant modification : les points 1, 2 et la suppression du bandeau teinté central étaient **déjà traités lors de la session "suite 10"**. Seul le positionnement du filigrane Afrique restait perfectible.

**Constat (structure du hero avant cette entrée)** :
- `<section id="accueil">` = `<AfricaBackdrop />` (silhouette Afrique en fond) + conteneur `flex flex-col lg:flex-row` à 2 colonnes `flex-1` : gauche (eyebrow générique "Solutions Digitales pour Entreprises", titre, sous-texte, CTAs, bandeau `STATS`), droite (`<AfricaMapVisual />`).
- Aucun badge "SIÈGE À YAOUNDÉ" distinct n'a jamais existé : le seul élément mettant une ville en avant est le chip "KumpaX · [ville]" à l'intérieur même de la carte — déjà "KumpaX · Dakar" depuis "suite 10".
- Aucune trace de Yaoundé dans la carte/itinéraire (confirmé par recherche) ; seule "Yaoundé, Cameroun" subsiste dans l'adresse de la section Contact, hors périmètre du hero.
- Le bandeau de séparation centrale (fond teinté sur la moitié droite) avait déjà été retiré et remplacé par `<AfricaBackdrop />`, mais ce filigrane était ancré uniquement sur la moitié droite (`-right-16`), ne couvrant donc pas vraiment la colonne de gauche — les deux colonnes ne partageaient pas un fond commun.

**Fait aujourd'hui** : repositionné `AfricaBackdrop` pour qu'il couvre **toute** la section hero (`absolute inset-0 w-full h-full` + `preserveAspectRatio="xMidYMid slice"`, au lieu de `-right-16 h-[140%] w-auto`). Les deux colonnes reposent désormais sur le même fond continu, sans rupture visuelle entre elles — la structure en 2 colonnes (texte / visuel) est conservée telle quelle (mise en page hero classique et adaptée), seule l'unification du fond change.

**Non touché** : la structure flex sous-jacente et l'empilement mobile (`flex-col` en dessous de `lg`) ; `AfricaBackdrop` reste `hidden lg:block`, donc aucun risque de superposition sur mobile/tablette.

**Vérifié** : `npm run build` passe sans erreur.

**Non vérifié visuellement** : capture d'écran automatisée toujours bloquée par le même problème d'installation Chromium (verrou `ms-playwright` non résolu, déjà signalé à 3 reprises dans cette session — non retenté cette fois). Description structurelle donnée à l'utilisateur en fin de réponse pour validation visuelle en local (`npm run dev`).

---

## 2026-07-27 (suite 12) — "Développement & langages" en bande défilante translucide

**Fait (`src/app/App.tsx`, section Domaines d'expertise)** :
- La grille statique de badges (fond `bg-muted`, bordure, carte par techno) est remplacée par une **bande défilante en continu** : la liste `DEV_SKILLS` est dupliquée dans le DOM, le second jeu portant `aria-hidden` (masqué aux lecteurs d'écran, il ne sert qu'à boucler visuellement sans coupure — `translateX(-50%)` correspond exactement à un jeu complet, donc la boucle est invisible quel que soit le nombre de logos).
- Plus de fond ni de bordure sur les logos : chaque techno est juste l'icône (couleur de marque conservée) + son nom, flottant sur la section — "translucide sans background" comme demandé.
- Fondu sur les bords gauche/droit via `mask-image` (CSS pur), pour que les logos apparaissent/disparaissent en douceur plutôt que d'être coupés net.
- Pause au survol (`animation-play-state: paused`) pour laisser le temps de lire un logo précis.

**Fait (`src/styles/tailwind.css`)** : nouvelles classes `.marquee-mask` / `.marquee-track` + keyframe `marquee-scroll` (26s, boucle linéaire).

**`prefers-reduced-motion`** : le défilement est explicitement coupé (`animation: none`), la piste repasse en `flex-wrap` (ligne statique qui s'enroule normalement), et le jeu dupliqué (`.marquee-duplicate`) est masqué avec `display:none` pour ne pas afficher chaque logo deux fois une fois la boucle désactivée.

**Vérifié** : `npm run build` passe sans erreur.

**Non vérifié visuellement** : capture d'écran automatisée toujours bloquée par le problème d'installation Chromium déjà signalé dans les deux entrées précédentes (non retenté). À vérifier en local via `npm run dev`, en particulier la vitesse de défilement (26s/boucle, ajustable si trop rapide/lent) et le rendu du fondu sur les bords.

---

## 2026-07-27 (suite 11) — Passe animation (via skill /frontend-design)

**Contexte** : le fade-in générique au scroll + hovers basiques jugés "trop minimalistes". Passe dédiée via le skill `frontend-design`, en se concentrant sur UN motif signature plutôt que de multiplier les effets décoratifs partout (principe du skill : "an orchestrated moment usually lands harder than scattered effects").

**Signature retenue — "signal en direct" sur la carte du hero** : les lignes de connexion depuis Dakar (HQ) vers les 3 pays satellites ne sont plus des pointillés statiques : le motif de tirets se déplace en boucle (`stroke-dashoffset` animé, CSS pur) pour évoquer un signal/trafic qui circule réellement — cohérent avec le positionnement "KumpaX connecte les entreprises à travers l'Afrique". Chaque ville satellite reçoit aussi un anneau "ping" qui s'agrandit et s'estompe (animation du rayon SVG `r`, pas de `transform` pour éviter le bug classique de `transform-origin` sur les formes SVG), avec un délai croissant selon la distance à Dakar pour suggérer un signal qui se propage vers l'extérieur.

**Écho — ligne de la timeline "Notre approche" qui se dessine** : la ligne dégradée (primary → turquoise) reliant les 6 étapes passe de `scaleX(0)`/`scaleY(0)` à `1` quand la section entre dans le viewport (via un sélecteur CSS `.reveal-visible .approach-line-h/-v`, sans JS supplémentaire) — reprend le même motif "connexion qui se construit" que le hero, cette fois pour une vraie séquence à 6 étapes où l'ordre compte réellement.

**Polish, plus discret** :
- Courbe d'`easing` du composant `Reveal` affinée (`cubic-bezier(0.16, 1, 0.3, 1)` façon "ease-out-expo" au lieu d'un `ease-out` plat) pour une décélération plus soignée.
- Révélation séquentielle (`delayMs` déjà existant sur `Reveal`) étendue aux grilles qui apparaissaient toutes en bloc jusqu'ici : les 4 cartes "Pour KumpaX", les 9 badges + 2 cartes de "Domaines d'expertise", les 5 stats de "Notre impact en chiffres", les 4 membres de l'équipe.
- Survol harmonisé sur les cartes (`hover:border-primary/40` en plus du lift déjà en place) pour "Pour KumpaX" et "Domaines d'expertise" — une légère réponse à la couleur de marque plutôt qu'un simple décalage vertical isolé.
- Mockups produits : lift légèrement plus prononcé (`-translate-y-1.5` + `scale-[1.01]`).

**`prefers-reduced-motion`** : les deux nouvelles animations continues (`map-connection`, `map-ping`) sont explicitement désactivées (`animation: none`) sous préférence réduite, plutôt que de compter uniquement sur le filet de sécurité global (`animation-duration: 0.01ms`) — une boucle infinie accélérée à 0.01ms clignoterait au lieu d'être vraiment statique, ce qui aurait été pire que l'état non animé. Le dessin de la ligne "Notre approche" est également neutralisé explicitement.

**Vérifié** : `npm run build` passe. Comptage des balises `<Reveal>`/`</Reveal>` équilibré (16/16) après toutes les modifications.

**Non vérifié visuellement** : la capture d'écran automatisée est toujours bloquée par le même problème d'installation Chromium (verrou `ms-playwright` qui n'aboutit jamais, rencontré à plusieurs reprises dans cette session) — non résolu, cette fois volontairement pas retenté pour ne pas continuer à y perdre du temps. **Recommandé de vérifier en local via `npm run dev`**, en particulier : le rendu du signal animé sur la carte du hero, le dessin de la ligne "Notre approche", et le comportement avec "Réduire les animations" activé dans l'OS.

---

## 2026-07-27 (suite 10) — Hero : HQ déplacé sur Dakar, suppression du bandeau central

**Fait (`src/app/App.tsx`, composant `AfricaMapVisual`)** :
- Le traitement "siège" (gros point + halos + badge blanc "KumpaX · ...") est passé de **Yaoundé** à **Dakar**. Yaoundé a été **entièrement retiré** de la carte (plus aucun point, ligne ou libellé ne le mentionne).
- `kx`/`ky` (position du siège) déplacés de `(78, 148)` à `(50, 60)`, dans la zone représentant le Sénégal.
- Le tableau `cities` ne contient plus Dakar (devenu le point HQ) — il ne liste plus que les 3 pays satellites : Banjul-Serrekunda, Conakry, Kinshasa, avec des coordonnées réajustées pour garder un espacement cohérent autour du nouveau point HQ (évite que le badge du siège chevauche les points/étiquettes voisins).
- Le badge "KumpaX · Dakar" est positionné **au-dessus** du point (et non en dessous comme pour Yaoundé), car le siège se trouve désormais près du bord supérieur gauche du repère SVG — repositionner en dessous ferait sortir le badge du cadre.
- L'encart flottant "4 pays" n'a pas eu besoin d'être changé : avec Dakar comme siège + 3 pays satellites, le total reste bien 4 pays représentés sur la carte.

**Fait (section hero)** :
- Retiré le bandeau de séparation au centre du hero (`<div className="absolute top-0 right-0 bottom-0 w-1/2 ..." style={{ background: "#F0F4FF" }} />`) qui créait une ligne de démarcation entre les deux moitiés de la section.
- Ajouté un nouveau composant `AfricaBackdrop` : la silhouette de l'Afrique (même tracé SVG que celui utilisé dans la carte), agrandie et affichée en filigrane très discret (`opacity-[0.05]`) derrière tout le contenu du hero, plutôt que confinée à la petite carte de droite — remplace visuellement l'ancien aplat de couleur par quelque chose de plus organique et cohérent avec le thème "présence en Afrique".

**Vérifié** : `npm run build` passe sans erreur. Relecture manuelle complète du JSX pour confirmer l'absence de chevauchement entre le badge HQ et les points/étiquettes voisins (calculs de coordonnées vérifiés à la main).

**Non vérifié visuellement** : la capture d'écran automatisée reste bloquée par le même problème récurrent d'installation du binaire Chromium pour l'outil de QA (déjà rencontré en fin de session précédente) — un process d'installation externe/concurrent maintient un verrou sur `ms-playwright` sans jamais aboutir. Non résolu cette fois faute de temps raisonnable à y consacrer davantage ; recommandé de vérifier visuellement via `npm run dev` en local.

**Ouvert** :
- Confirmer visuellement le rendu (positionnement du badge Dakar, lisibilité du filigrane Afrique en arrière-plan) dès que possible.
- La section Contact affiche toujours "Yaoundé, Cameroun" comme adresse — **non modifiée** (hors du périmètre de cette demande, qui portait explicitement sur le hero) mais à noter : il y a maintenant une incohérence potentielle entre la carte (siège affiché à Dakar) et l'adresse de contact (toujours Yaoundé). À trancher si besoin.

---

## 2026-07-27 (suite 9) — Dockerisation pour le déploiement

**Fait — nouveaux fichiers** :
- `Dockerfile` : build multi-stage. Stage 1 (`node:24-alpine`, aligné sur la version Node locale) : `npm ci` puis `npm run build`. Stage 2 (`nginx:1.27-alpine`) : sert uniquement `dist/` — pas de runtime Node dans l'image finale (image finale ~40 Mo au lieu de plusieurs centaines). `HEALTHCHECK` intégré (`wget` sur `/`, `busybox` déjà présent dans l'image alpine).
- `docker/nginx.conf` : gzip, en-têtes de sécurité (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), cache long (`expires 1y`) sur `/assets/` (fichiers hashés par Vite, sûrs à cacher indéfiniment), `expires -1` sur `index.html` (jamais caché, pour que chaque déploiement soit visible immédiatement), fallback `try_files ... /index.html` pour le routing.
- `docker-compose.yml` : service unique, port `8080:80`, healthcheck, commentaire pour l'usage derrière un reverse proxy (Traefik/Coolify/nginx).
- `.dockerignore` : exclut `node_modules`, `dist`, `.git`, `docs`, `.claude`, `.gstack`, etc. du contexte de build.

**Bug trouvé et corrigé pendant les tests** : la première version de `nginx.conf` utilisait `add_header Cache-Control ...` dans `location /assets/` et `location = /index.html`. Or nginx **remplace** (ne fusionne pas) les `add_header` hérités du niveau `server` dès qu'un `location` déclare son propre `add_header` — résultat : les 3 en-têtes de sécurité disparaissaient silencieusement sur ces deux emplacements (vérifié avec `curl -sD -` sur le conteneur réellement démarré). **Corrigé** en remplaçant `add_header Cache-Control` par la directive `expires` (qui ne déclenche pas ce comportement de remplacement), ce qui règle le problème sans avoir à dupliquer les en-têtes de sécurité dans chaque `location`.

**Vérifié en conditions réelles** (`docker build` + `docker run`, pas seulement une relecture du Dockerfile) :
- Build de l'image : réussi (le stage Node exécute `npm ci` puis `npm run build` sans erreur, résultat identique au build local).
- `GET /` → 200, `Cache-Control: no-cache`, les 3 en-têtes de sécurité présents.
- `GET /assets/index-*.js` → 200, `Cache-Control: max-age=31536000`, en-têtes de sécurité présents.
- `GET /robots.txt` et `/sitemap.xml` → 200, contenu correct.
- `GET /chemin/inexistant` → 200 (fallback `try_files` vers `index.html`, comportement correct pour une SPA même si le routing actuel n'utilise que des ancres).
- `HEALTHCHECK` du conteneur → `healthy` après le `start_period`.
- Image de test supprimée après vérification (`docker rmi`).

**Ouvert / à décider par l'utilisateur avant un déploiement réel** :
- Le port hôte dans `docker-compose.yml` (`8080:80`) est un choix par défaut à adapter selon l'infrastructure cible.
- Si déploiement derrière un reverse proxy existant (Traefik, Coolify, etc. — cohérent avec l'infra Odoo déjà utilisée par ailleurs), retirer le mapping de port et brancher les labels/règles de routage appropriés (non ajoutés ici, dépend de la config du reverse proxy en place, non connue).
- HTTPS/TLS non géré dans cette image (attendu : délégué à un reverse proxy en amont, pratique standard).

---

## 2026-07-27 (suite 8) — Nettoyage du code mort et des dépendances inutilisées

**Contexte** : nettoyage demandé du scaffold Figma Make jamais nettoyé (constat détaillé dans `docs/AUDIT.md` §3.2), avec vérification systématique par recherche d'import avant toute suppression.

**Divergence trouvée et signalée avant d'agir** : la demande mentionnait de garder `accordion.tsx` car "utilisé par la section FAQ". Vérification faite : **aucune section FAQ n'existe dans `App.tsx`**, et `accordion.tsx` n'est importé nulle part (ni par `App.tsx`, ni par aucune des sections ajoutées récemment). Question posée à l'utilisateur, qui a confirmé de supprimer `accordion.tsx` aussi.

**Fait — suppression de fichiers** (après recherche d'import confirmant zéro référence dans `src/`, y compris dans les nouvelles sections Pour KumpaX / Notre approche / Domaines d'expertise / Notre impact en chiffres) :
- `src/app/components/ui/` entier (48 fichiers shadcn/ui, dont `accordion.tsx`).
- `src/app/components/figma/ImageWithFallback.tsx`.
- `src/imports/image.png`.
- `src/styles/globals.css`.
- Dossiers `src/app/components/` et `src/imports/` retirés (devenus vides).

**Fait — nettoyage `package.json`** : suppression de toutes les dépendances confirmées inutilisées par recherche d'import dans `App.tsx`/`main.tsx` : `@emotion/react`, `@emotion/styled`, `@mui/material`, `@mui/icons-material`, `@popperjs/core`, tout `@radix-ui/*` (y compris `react-accordion`, plus nécessaire), `canvas-confetti`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `next-themes`, `react-dnd` + `react-dnd-html5-backend`, `react-hook-form`, `react-router`, `react-slick`, `react-resizable-panels`, `react-responsive-masonry`, `recharts`, `sonner`, `vaul`.
- **Allé au-delà de la liste explicite fournie** : `motion`, `react-day-picker`, `react-popper`, `class-variance-authority`, `clsx`, `tailwind-merge` ne figuraient pas dans la liste donnée par l'utilisateur (probablement un oubli de recopie de l'audit initial), mais la vérification par recherche d'import a confirmé qu'ils étaient eux aussi totalement inutilisés une fois `src/app/components/ui/` supprimé (c'était leur seul consommateur). Retirés également, conformément à l'esprit du point 5 de la demande ("vérifie que chaque élément n'est vraiment utilisé nulle part").
- Dépendances conservées : `lucide-react`, `react-icons`, `tw-animate-css`.

**Effet de bord détecté et corrigé** : après `npm i`, le build échouait (`Rollup failed to resolve import "react-dom/client"`). Cause : `react`/`react-dom` étaient déclarés en `peerDependencies` (convention du scaffold Figma Make, où l'hôte fournissait React) et n'étaient installés dans `node_modules` que parce que d'autres dépendances (MUI, Radix...) les déclaraient elles-mêmes comme peer — en les retirant, plus rien ne déclenchait leur installation. **Corrigé** en déplaçant `react` et `react-dom` (18.3.1) de `peerDependencies`/`peerDependenciesMeta` vers `dependencies`, ce qui est de toute façon la bonne pratique pour une application autonome (par opposition à une librairie partagée).

**Vérifié** :
- `npm i` : 200 paquets supprimés de `node_modules`.
- `npm run build` : passe sans erreur. Bundle CSS réduit de ~105 Ko à ~39 Ko (Tailwind ne scanne plus les classes des composants supprimés). Bundle JS inchangé (~223 Ko) — le tree-shaking de Vite excluait déjà ce code mort du bundle final avant même le nettoyage.
- `npm audit` : 1 vulnérabilité haute restante, sur `vite` lui-même (dev server, plusieurs CVE de traversée de chemin/lecture de fichiers). Corrigeable via `npm audit fix --force` mais installerait `vite@6.4.3`, hors de la plage figée par le `pnpm.overrides` du projet (`6.3.5`) — **non touché**, décision à prendre par l'utilisateur.
- Git : toujours aucun dépôt initialisé dans ce dossier — pas de commit possible (instruction conditionnelle, confirmé avant d'agir).

**Fait — documentation** : `docs/AUDIT.md` mis à jour (résumé exécutif, §2 gestionnaire de paquets, §3 architecture + §3.2 réécrite en "nettoyé", §4.2/4.3 marqués résolus, §7 tableau de recommandations avec statuts).

**Ouvert** :
- `pnpm-workspace.yaml` existe toujours alors que le projet est installé/buildé avec npm — incohérence mineure non résolue (à trancher : retirer le fichier ou migrer réellement vers pnpm).
- La vulnérabilité `vite` (dev-only) reste à traiter si l'utilisateur veut bumper la version.
- Tous les points encore ouverts de l'audit (formulaire de contact, git init, tsconfig, découpage de `App.tsx`, pages légales, numéro de téléphone réel, image og:image) restent inchangés — voir `docs/AUDIT.md` §7.

---

## 2026-07-27 (suite 7) — Harmonisation des coordonnées de contact

**Fait (`src/app/App.tsx`)** :
- **Email unifié** : `hello@kumpax.com` (footer, colonne Contact) → `contact@kumpax.com`. Un seul email "officiel" dans tout le fichier désormais. `alexis@kumpax.com` (email personnel fictif d'un membre de l'équipe dans le mock UI KumpaCard) laissé tel quel — ce n'est pas l'email général du site, hors du périmètre de la demande.
- **Téléphone placeholder `+237 6XX XXX XXX`** : non remplacé (aucune valeur inventée). Un commentaire TODO explicite ajouté juste au-dessus des 3 occurrences : mock UI KumpaCard (commentaire JS `//`, dans un littéral de tableau), section Contact (commentaire JSX `{/* */}`), footer (commentaire JSX `{/* */}`).
- **Réseaux sociaux** :
  - Section Contact : les 3 icônes (LinkedIn, X, Instagram) étaient toutes en `href="#"` sans exception — bloc entier retiré proprement (le retrait ne casse pas la mise en page, juste une colonne de contact un peu plus courte).
  - Footer : le tableau `[Linkedin, Twitter, Mail]` était aussi entièrement en `href="#"`. LinkedIn et Twitter retirés (aucune URL réelle). **Décision pour l'icône Mail, à valider** : plutôt que de la supprimer aussi, je l'ai transformée en lien fonctionnel `href="mailto:contact@kumpax.com"` — ce n'est pas un réseau social à proprement parler, et contrairement à LinkedIn/Twitter on a déjà une vraie destination (l'email qu'on vient d'harmoniser) juste à côté dans le même footer. Si tu préfères la retirer complètement plutôt que la convertir, dis-le-moi.
  - Imports `Linkedin`, `Twitter`, `Instagram` retirés de `lucide-react` (devenus inutilisés après ces suppressions) — seul `Mail` reste, déjà utilisé ailleurs dans le fichier.
  - Liens légaux du footer (Confidentialité, CGU, Mentions légales, toujours en `href="#"`) **non touchés** — ce ne sont pas des réseaux sociaux, hors périmètre de cette demande.

**Vérifié** : `npm run build` passe sans erreur.

**Ouvert** :
- Confirmer si la conversion de l'icône Mail du footer en `mailto:contact@kumpax.com` convient, ou si tu préfères la retirer comme les autres.
- Les 3 TODO téléphone restent à traiter avant mise en production (numéro réel à fournir).

---

## 2026-07-27 (suite 6) — Préparation SEO pour mise en production sur kumpax.com

**Contexte** : le site doit passer en production publique sur kumpax.com. Demande limitée au SEO/meta (`index.html`, `robots.txt`, `sitemap.xml`) — design et contenu de page non touchés.

**Fait (`index.html`)** :
- Retiré `<meta name="robots" content="noindex, nofollow">` — la page pourra désormais être indexée.
- Ajouté `<link rel="canonical" href="https://kumpax.com/" />`.
- Ajouté les meta Open Graph : `og:title`, `og:description` (rédigés en français, cohérents avec le contenu réel : 4 SaaS KumpaX Store/VisitApp/MaxImmo/KumpaCard + intégration Odoo + présence Afrique), `og:url` (`https://kumpax.com/`), `og:type` (`website`).
- Ajouté les Twitter Card : `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`.
- **`og:image` / `twitter:image` non ajoutés** — laissés en commentaire avec un TODO explicite : `src/imports/image.png` (876×637px) est la seule image du projet, mais c'est une capture d'écran non brandée d'une ancienne variante du formulaire de contact (fond sombre, adresse "Dakar, Sénégal" au lieu de Yaoundé — incohérente avec le contenu actuel), inutilisée dans le code, impropre à un partage social. **À signaler à l'utilisateur** : il faut fournir/créer une image dédiée (1200×630px recommandé) avant de décommenter ces balises.

**Fait (nouveaux fichiers)** :
- `public/robots.txt` : autorise l'indexation (`Allow: /`) et référence `https://kumpax.com/sitemap.xml`.
- `public/sitemap.xml` : liste la page d'accueil (`https://kumpax.com/`) avec `lastmod`, `changefreq`, `priority`.
- Vérifié après `npm run build` que les deux fichiers sont bien copiés tels quels dans `dist/` (comportement standard de Vite pour le dossier `public/`).

**Signalé, non modifié (hors du périmètre demandé)** :
- **Favicon absent** : aucun fichier favicon n'existe dans le projet, et `index.html` n'en référence aucun (les navigateurs retomberont sur une requête par défaut `/favicon.ico`, qui échouera silencieusement). À fournir/créer si souhaité.
- **`<title>` de la page** toujours "Premium SaaS Showcase Website" (résidu de l'export Figma Make) et `<meta name="description">` toujours en anglais — tous deux comptent pour le référencement organique (snippet Google) mais n'étaient pas dans la liste des 6 points demandés ; non touchés pour respecter le périmètre, mais à corriger avant mise en production réelle.

**Vérifié** : `npm run build` passe sans erreur ; `robots.txt` et `sitemap.xml` confirmés présents dans `dist/` après build.

**Ouvert** :
- Fournir une image `og:image`/`twitter:image` (1200×630px) pour activer le partage social avec aperçu visuel.
- Décider si le favicon, le `<title>`, et le `<meta name="description">` (actuellement en anglais et générique) doivent être corrigés avant la mise en ligne réelle.

---

## 2026-07-27 (suite 5) — Nouvelle section "Notre approche" (timeline 6 étapes) + token turquoise

**Contexte** : demande basée sur une maquette fournie (`D:\img_dsc\kumpax_vitrine.png`) — eyebrow "NOTRE APPROCHE", titre, sous-titre, timeline horizontale à 6 étapes numérotées reliées par une ligne dégradée primary→turquoise.

**Fait — `src/styles/theme.css`** :
- Ajout du token `--turquoise: #22D3EE` (cyan vif), dans `:root` **et** dans `.dark` (pour rester cohérent si un mode sombre est activé un jour), plus mappage `--color-turquoise: var(--turquoise)` dans le bloc `@theme inline` pour que Tailwind génère les utilitaires (`bg-turquoise`, `text-turquoise`, etc.). Vérifié dans le CSS compilé que `--turquoise:#22d3ee` est bien présent.
- Aucune autre couleur n'existait déjà pour ce rôle (l'`--accent` existant, `#3B5BFF`, est un bleu-violet, pas un turquoise/cyan) — nouvelle variable strictement nécessaire, ajoutée en cohérence avec le nommage existant du fichier.

**Fait — `src/app/App.tsx`** :
- **Placement retenu** : entre `#pour-kumpax` et `#solutions`, comme suggéré par l'utilisateur (cohérent : confiance → méthode de travail → produits).
- Nouveau composant `<section id="approche" className="bg-background">` avec eyebrow "Notre approche", titre "Une méthode éprouvée, du concept au support", sous-titre "Six étapes claires pour transformer vos idées en solutions digitales opérationnelles." — texte fourni par l'utilisateur, repris tel quel.
- Tableau `APPROACH_STEPS` (6 entrées : Découverte, Analyse, Conception, Développement, Déploiement, Support), chacune avec une description courte **rédigée par Claude, à valider** :
  1. Découverte : « Un échange pour cerner vos objectifs, vos contraintes et vos priorités. »
  2. Analyse : « Une étude approfondie de vos besoins pour cadrer la solution idéale. »
  3. Conception : « La maquette et l'architecture de votre solution prennent forme. »
  4. Développement : « Nos équipes construisent votre solution, avec des points d'étape réguliers. »
  5. Déploiement : « Votre solution est mise en ligne et vos équipes sont formées. »
  6. Support : « Un accompagnement continu pour faire évoluer votre solution sereinement. »
- Fonction utilitaire `mixHex(hexA, hexB, t)` : interpole entre deux couleurs hex pour teinter chaque cercle d'étape en cohérence avec la position de la ligne dégradée à cet endroit (cercle 1 plus proche du bleu `--primary`, cercle 6 plus proche du turquoise). Constantes `APPROACH_GRADIENT_FROM`/`APPROACH_GRADIENT_TO` dupliquent volontairement les valeurs hex de `--primary`/`--turquoise` (JS ne peut pas lire une valeur `var()` CSS sans `getComputedStyle`) — commentaire ajouté dans le code pour signaler cette dépendance si les tokens changent un jour.
- **Deux structures DOM distinctes pour le responsive**, chacune avec ses propres `<Reveal>` :
  - `hidden lg:block` : timeline horizontale, `grid grid-cols-6`, ligne de connexion en `position: absolute` avec `background: linear-gradient(to right, var(--primary), var(--turquoise))`, positionnée à `left-[8.333%] right-[8.333%]` pour relier exactement le centre du 1er cercle au centre du 6e (colonnes égales, sans gap qui aurait faussé le calcul).
  - `lg:hidden` : timeline verticale, ligne `linear-gradient(to bottom, ...)`, étapes empilées avec `space-y-8`, cercle + titre + description côte à côte.
- **Effet de révélation séquentielle (bonus demandé)** : le composant `Reveal` (déjà utilisé partout ailleurs) a été étendu avec une prop optionnelle `delayMs` (`style={{ transitionDelay }}`), rétrocompatible (aucun changement pour les usages existants qui ne la passent pas). Chaque étape est enveloppée dans son propre `<Reveal delayMs={i * 100}>`, imbriqué dans le `<Reveal>` englobant l'en-tête de section — donne un effet de cascade (étape 1 apparaît, puis 2 100ms après, etc.) tout en réutilisant le même mécanisme IntersectionObserver + garde `prefers-reduced-motion` déjà en place (pas de nouveau code de gestion du motion réduit nécessaire).
- Couleurs de structure sur tokens `theme.css` (`bg-background`, `bg-secondary`, `text-primary`, `text-foreground`, `text-muted-foreground`, `bg-card`) ; seule la ligne et les cercles utilisent le dégradé primary→turquoise comme demandé.

**Vérifié** : `npm run build` passe sans erreur.

**Ouvert** :
- Les 6 descriptions d'étapes sont des propositions à valider/reformuler.
- Vérification visuelle toujours en attente (outil de QA navigateur, cf. entrées précédentes) — en particulier pour confirmer que le dégradé de couleur par cercle rend bien comme sur la maquette fournie.

---

## 2026-07-27 (suite 4) — Nouvelle section "Notre impact en chiffres" (compteurs animés)

**Fait (`src/app/App.tsx`)** :
- **Titre de section proposé** : "Notre impact en chiffres" (au lieu de "Nos réalisations" suggéré par l'utilisateur, qui avait invité une alternative plus percutante) — **à valider/ajuster**.
- Nouvelle `<section id="impact" className="bg-primary">` insérée juste avant `#equipe` (Notre équipe), fond `--primary` plein (bleu KumpaX) pour bien se détacher visuellement du reste de la page, comme demandé.
- Tableau `IMPACT_STATS` (5 entrées, icônes déjà importées — `Package`, `Headphones`, `Zap`, `Settings`, `Globe`, aucun nouvel import) :
  - 10+ — Projets livrés
  - 7/7 j — Support disponible
  - 5+ — Solutions innovantes
  - 3+ ans — Expertise ERP
  - 4 — Pays de déploiement
- Chaque stat a un `value` numérique animable et un `suffix` statique. Pour les valeurs composites, seule la partie numérique pertinente compte de 0 jusqu'à sa cible, le reste reste fixe : "7/7 j" anime le premier 7 (le `/7 j` est le suffixe statique), "3+ ans" anime le 3 (`+ ans` en suffixe statique).
- Nouveau composant `AnimatedStat` (à côté de `Reveal`, même philosophie) : IntersectionObserver propre au composant (déclenchement une seule fois, `threshold: 0.4`), puis boucle `requestAnimationFrame` avec easing ease-out quadratique (`1-(1-p)²`) sur 1000ms (dans la fourchette 800-1200ms demandée) pour compter de 0 à la valeur cible.
- **`prefers-reduced-motion: reduce`** : si activé, le composant affiche directement la valeur finale sans lancer la boucle d'animation (vérifié via `matchMedia`, même garde que `Reveal`).
- Couleurs 100% sur tokens `theme.css` : `bg-primary` (fond de section), `text-primary-foreground` (chiffres, icônes, titre), `text-primary-foreground/60` (libellés), `bg-primary-foreground/10` (cercle d'icône) — vérifié dans le CSS compilé que ces classes résolvent bien vers `var(--primary)` / `var(--primary-foreground)`.
- Layout responsive : `grid-cols-2 sm:grid-cols-3 lg:grid-cols-5` (2 colonnes mobile → 3 tablette → 5 colonnes desktop), pas de scroll horizontal nécessaire à ce nombre d'éléments.
- Toute la section est enveloppée dans `<Reveal>` (même fade-in au scroll que les autres sections) — donc à l'entrée dans le viewport, le fondu ET le compteur se déclenchent quasi simultanément (deux observers indépendants sur la même zone).

**Vérifié** : `npm run build` passe sans erreur.

**Ouvert** :
- Valider le titre "Notre impact en chiffres" (ou revenir à "Nos réalisations" tel quel, ou une autre variante).
- Vérification visuelle de l'animation de comptage dans un navigateur toujours en attente (cf. entrée précédente sur le blocage de l'outil de QA visuelle).

---

## 2026-07-27 (suite 3) — Nouvelle section "Domaines d'expertise" + react-icons

**Fait** :
- Installé `react-icons` (^5.7.0), seule nouvelle dépendance ajoutée dans cette session, explicitement demandée par l'utilisateur pour afficher des logos officiels de technologies (`react-icons/si` = Simple Icons).
- Import ciblé de 9 icônes uniquement (pas d'import global du module) : `SiJavascript, SiReact, SiTypescript, SiAngular, SiNodedotjs, SiMongodb, SiDocker, SiPython, SiDjango`. Noms vérifiés dans `node_modules/react-icons/si/index.d.ts` avant usage.
- **Titre de section proposé** : "Domaines d'expertise" (au lieu du "Domaines de compétences" suggéré par l'utilisateur, qui avait explicitement invité une alternative plus percutante) — **à valider/ajuster**.
- Nouvelle `<section id="expertise">` insérée entre `#solutions` et `#services` (après la vitrine produits, avant l'intégration Odoo) dans `src/app/App.tsx` :
  1. **Bloc "Développement & langages"** : tableau `DEV_SKILLS` (9 entrées, logo + nom), grille responsive `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5`. Les logos utilisent leurs couleurs de marque officielles (ex. `#F7DF1E` JavaScript, `#61DAFB` React...) — volontairement **hors tokens `theme.css`**, car recolorer un logo de marque avec la couleur primaire du site le rendrait méconnaissable ; tout le reste (fond de carte, bordure, texte) reste sur les tokens.
  2. **Bloc "Science des données & IA"** et **3. "Collecte de données"** : cartes `DOMAIN_CARDS` avec icône générique lucide-react déjà importée (`BarChart3`, `Search`), titre, description courte rédigée par Claude — **à valider** :
     - Science des données & IA : « De l'analyse prédictive aux modèles d'intelligence artificielle sur mesure, nous transformons vos données en décisions. »
     - Collecte de données : « Des pipelines fiables pour capter, structurer et fiabiliser la donnée, quelle que soit sa source. »
- Couleurs de la structure (hors logos de marque) sur tokens `theme.css` : section `bg-white` (séparation nette après le dernier bloc produit en `#F7F8FC` et avant la section Odoo sombre), cartes `bg-muted border border-border` (au lieu de `bg-card`, pour qu'elles se détachent visuellement d'une section blanche — même logique que l'encart "Cas d'usage" déjà présent ailleurs dans le fichier, mais via le token `--muted`), icônes génériques sur `bg-secondary`/`text-primary`.
- Même logique d'animation que les sections précédentes : `<Reveal>` (IntersectionObserver, respect de `prefers-reduced-motion`), + hover lift 300ms sur les badges et les cartes.

**Vérifié** : `npm run build` passe (bundle JS +~17 Ko gzip pour les 9 icônes importées individuellement — confirme que le tree-shaking a bien évité d'embarquer tout `react-icons`).

**Ouvert** :
- Valider le titre "Domaines d'expertise" (ou repartir sur "Domaines de compétences" tel quel, ou une autre variante).
- Valider/reformuler les 2 descriptions de blocs (Science des données & IA / Collecte de données).

---

## 2026-07-27 (suite 2) — Nouvelle section "Pour KumpaX"

**Fait (`src/app/App.tsx`)** :
- Ajout d'un tableau `TRUST_POINTS` (4 entrées) juste après `STATS` : Expertise technologique (icône `Code2`), Solutions innovantes (`Zap`), Support réactif (`Headphones`), Technologies modernes (`Globe`) — les 4 icônes étaient déjà importées et utilisées ailleurs dans le fichier (section Odoo/Services), aucun nouvel import ajouté.
- Taglines rédigées par Claude à titre de proposition, à valider/ajuster par l'utilisateur :
  - Expertise technologique : « Une maîtrise technique solide, au service de vos ambitions. »
  - Solutions innovantes : « Des solutions innovantes qui anticipent les besoins de demain. »
  - Support réactif : « Un support réactif, présent à chaque étape de votre projet. »
  - Technologies modernes : « Des technologies modernes, robustes et pensées pour durer. »
- Nouvelle section `<section id="pour-kumpax">` insérée entre la fermeture du hero (`#accueil`) et le début de `#solutions` : eyebrow "Pourquoi KumpaX", titre `<h2>` **"Pour KumpaX"** (gardé tel quel, non reformulé), sous-titre court, puis grille de 4 cartes (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`, mêmes breakpoints que la section Équipe) — responsive 1/2/4 colonnes comme demandé.
- Couleurs : entièrement construite avec les utilitaires Tailwind adossés aux tokens de `src/styles/theme.css` (`bg-background`, `bg-card`, `border-border`, `bg-secondary`, `text-primary`, `text-foreground`, `text-muted-foreground`) plutôt qu'avec des couleurs hexadécimales en dur — contrairement au reste du fichier qui utilise des hex arbitraires (`#1234B0`, etc.) correspondant aux mêmes valeurs. Vérifié dans le CSS compilé (`dist/assets/*.css`) que ces classes résolvent bien vers `var(--primary)`, `var(--secondary)`, `var(--border)`, etc. — aucune nouvelle couleur introduite.
- Animation : section enveloppée dans `<Reveal>` (même composant/logique IntersectionObserver que la session précédente), + léger hover lift (`hover:-translate-y-1`, 300ms via le default-transition-duration déjà homogénéisé) sur chaque carte.

**Vérifié** : `npm run build` passe sans erreur.

**Ouvert** :
- Les 4 taglines sont des propositions à valider/reformuler par l'utilisateur.
- Le sous-titre et l'eyebrow ("Pourquoi KumpaX") sont aussi des ajouts de rédaction libre pour rester cohérent avec le pattern des autres sections (eyebrow + h2 + sous-titre) — à ajuster si besoin.

---

## 2026-07-27 (suite) — Animations légères + mise à jour de la carte de présence

**Contexte** : suite à la session d'audit, décision utilisateur de finir le design frontend avant de brancher boutons/formulaires (backend). Deux changements demandés dans cette session : mise à jour de la carte de présence Afrique du hero, puis ajout d'animations légères.

**Fait — carte de présence (`AfricaMapVisual` dans `src/app/App.tsx`)** :
- Remplacé les 5 villes précédentes (Le Caire, Dakar, Lagos, Nairobi, Johannesburg) par les 4 nouveaux pays de présence demandés : Dakar (Sénégal), Banjul-Serrekunda (Gambie), Conakry (Guinée), Kinshasa (RD Congo).
- Coordonnées SVG recalculées de façon géographiquement cohérente (Sénégal/Gambie/Guinée alignés sur la côte ouest, du nord au sud ; Kinshasa positionné au sud-est du HQ Yaoundé).
- **Ajustement manuel nécessaire et fait** : la position initiale de Kinshasa (92, 175) chevauchait l'étiquette blanche "KumpaX · Yaoundé" — déplacée à (95, 190) pour éviter la collision visuelle.
- Mis à jour le chiffre "5 pays" → "4 pays" dans l'encart flottant "Présence" du même composant, pour rester cohérent avec les 4 points désormais affichés.
- **Non touché, à surveiller** : le tableau `STATS` (bandeau de confiance du hero, plus haut dans le fichier) affiche toujours "5" pour "Pays" et "5" pour "Plateformes" (alors qu'il n'y a que 4 produits) — incohérences pré-existantes, hors du périmètre demandé, à trancher par l'utilisateur.

**Fait — animations légères (CSS natif / Tailwind uniquement, aucune dépendance ajoutée)** :
- `src/styles/tailwind.css` : ajout d'un bloc `@theme { --default-transition-duration: 300ms; }` qui homogénéise en un seul endroit la durée de **toutes** les transitions Tailwind existantes (`transition-colors`, `transition-all`, `transition-transform`) déjà utilisées sur les boutons, liens et cartes — remplace le défaut Tailwind de 150ms sans toucher aux dizaines de classes une par une.
- Ajout des classes `.reveal` / `.reveal-visible` (fade-in + `translateY(20px)→0`, 600ms ease-out) pour l'apparition au scroll.
- Ajout d'un bloc `@media (prefers-reduced-motion: reduce)` qui neutralise totalement `.reveal` (contenu visible immédiatement) et écrase `transition-duration`/`animation-duration` à 0.01ms sur `*` — respect impératif de la préférence système.
- `src/app/App.tsx` : nouveau composant `Reveal` (hook `IntersectionObserver` interne, pas de librairie tierce) qui bascule la classe `reveal-visible` dès qu'un bloc entre dans le viewport ; bascule aussi immédiatement à `visible=true` sans observer si `matchMedia("(prefers-reduced-motion: reduce)")` est vrai (double protection avec le CSS).
- `<Reveal>` appliqué à : l'intro de la section Solutions, chacun des 4 blocs produits, la section Odoo/Services, la section Équipe, la section Contact. Le hero n'est pas animé (déjà chargé au premier écran), le footer non plus (faible valeur ajoutée).
- Ajouté un léger hover "lift" (`hover:-translate-y-1`, 300ms via le nouveau défaut) sur les mock UI produits (Store/VisitApp/MaxImmo/KumpaCard), qui n'avaient aucune interaction au survol auparavant.
- Corrigé une incohérence trouvée en homogénéisant : le lien du menu mobile n'avait pas de `transition-colors` contrairement à son équivalent desktop — ajouté.
- **Vérifié** : `npm run build` passe sans erreur après ajout (build Vite terminé en ~1.3s, aucun warning nouveau).
- **Non vérifié visuellement dans un navigateur** au moment de la rédaction de cette entrée — l'installation du binaire Chromium headless nécessaire à l'outil de QA visuelle était en cours en arrière-plan. À vérifier visuellement dès que possible (responsive, dark mode navigateur, `prefers-reduced-motion` activé).

**Ouvert** :
- Décider si `STATS` (bandeau confiance hero) doit aussi passer de "5" à "4" pays, et si "5 Plateformes" doit devenir "4".
- Valider visuellement le rendu des animations et de la nouvelle carte une fois le test navigateur possible.

---

## 2026-07-27 — Audit initial + mise en place de la documentation

**Contexte** : Premier passage de Claude Code sur ce projet. Aucun dépôt git, aucune documentation de contexte n'existait encore.

**Fait** :
- Audit complet du code physique du projet (lecture de `App.tsx`, `package.json`, `vite.config.ts`, `index.html`, styles, structure `src/`).
- Rédaction de [`docs/AUDIT.md`](AUDIT.md) : constat détaillé (monolithe `App.tsx` de ~1160 lignes, 48 composants shadcn/ui et ~35 dépendances non utilisées, formulaire de contact non fonctionnel, SEO désactivé via `noindex, nofollow`, absence de git/lockfile/lint/tests).
- Création de `CLAUDE.md` à la racine du projet (chargé automatiquement par Claude Code en début de session) qui référence `docs/AUDIT.md` et ce fichier.

**Constats clés à retenir pour la suite** :
- Le projet est un export Figma Make jamais nettoyé après export.
- Le formulaire de contact affiche un succès mais n'envoie rien nulle part — c'est le point le plus urgent si le site doit recevoir de vrais visiteurs.
- Pas de dépôt git — à initialiser dès que l'utilisateur est prêt à versionner le travail.

**Ouvert / décisions à prendre par l'utilisateur** :
- Garder ou nettoyer les composants shadcn/ui et dépendances inutilisées ?
- Quel service utiliser pour le formulaire de contact (backend propre, ou service tiers) ?
- Faut-il initialiser git maintenant ?

---

<!-- Nouvelle entrée : copier le gabarit ci-dessous en haut de la liste (ordre antichronologique) -->
<!--
## AAAA-MM-JJ — Titre court de la session

**Fait** :
-

**Décisions** :
-

**Ouvert** :
-
-->
