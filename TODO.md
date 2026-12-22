# TODO

## Couleurs d'icône (`src/styles/icons.css`)

- **`--icon-comete` déprécié côté tokens** (constaté le 13/12/2026) : le checkout local de comete-design-tokens (0.85.0) déprécie `--icon-comete`, `--icon-on-dark-surface-comete` et `--icon-on-light-surface-comete` au profit de `--icon-comete-primary`. `src/tokens.test.ts` échoue en local. Passer `icons.css` sur les nouveaux noms et relever le peer des tokens.
- **Garde des tokens référencés, locale seulement** : `src/tokens.test.ts` (0.15.0) vérifie chaque `var(--…)` contre le CSS des tokens et refuse les tokens dépréciés (sauf `--icon-disabled`). Elle lit le checkout voisin `../comete-design-tokens` et ne tourne pas en CI : le `GITHUB_TOKEN` de ce dépôt reçoit un 403 sur `@aexae/comete-design-tokens`. Pour l'activer en CI : dans les réglages du paquet comete-design-tokens (Manage Actions access), donner la lecture au dépôt comete-icons, puis passer les tokens en devDependency et lire `node_modules`.
- **`sync-icon-colors` lit encore le checkout voisin** (`../../comete-design-tokens/build/css`) : le brancher sur la devDependency pour ne plus dépendre de l'état local du dépôt tokens.

## Tags de recherche (`data/icon-tags.csv`)

### Ouvert

- **30 icônes sans tag** (sans signification dans le classeur ni titre sur la page Figma, souvent ajoutées depuis Material) : Assignment, AwardStar, CollapseAll, CollapseContent, Contacts, DarkMode, DeployedCode, Event, EventNote, ExpandLess, ExpandMore, Figma, Inbox, Label, License, LightMode, LocationChip, MyLocation, NoteAdd, NotificationsOff, QuickReference, RestoreFromTrash, RocketLaunch, SearchOff, Share, Shield, TaskAlt, Timelapse, UnfoldLess, UnfoldMore. À renseigner à la main.
- **Icônes absentes de la page Figma 620:2966** : 28 des icônes sans tag ci-dessus + `CalendarProfile` (qui a un ID Omnis). La page n'est donc pas un inventaire complet du paquet.
- **Exemples provisoires sur la page Figma** : « ??? » pour 13 icônes (produits Comète, `Api`, `IosShare`, `Sparkle`, `ScheduleSend`) et « Example » pour les émojis. Écartés de l'amorçage.
- **Sections Figma en anglais** (« Miscellaneous » ×45, « Arrows » ×36…) amorcées comme tags : bruit probable, à trancher (colonne « Catégorie » séparée, ou suppression).
- **8 icônes dont la version Figma diffère du paquet** (récupérées par le sync du 04/11/2026, non régénérées) : `CalendarToday`, `Camera`, `Female`, `New`, `Service`, `Today`, `Wifi`, `WifiOff`. Décider s'il faut les régénérer (`optimize`/`generate --only`) : `Today` et `CalendarToday` avaient été alignées sur Material par Ruth en 0.9.0.
- **Classeur, lignes DPAE 160011 à 160014** : colonne « Action » à « Remplacé par 99990203 / 99990213 / 99990212 / 8037 », des ID sans rapport (`SelectAll`, `KeepSelection`, `RemoveSelection`, `DirectionsCar`). Probable erreur de saisie. Ces lignes sont exclues des tags tant que la mention reste.
- **`Reference` sans ID Omnis** : l'ID 99990704 (« Référence (commande) ») désigne encore `LabelImportant` dans le classeur. À réattribuer si `Reference` est l'icône voulue.
- **Figma, calques masqués restants** : `Icon/AlternateEmail` masquée (620:4944), `Icon/VisibilityAll` masquée (800:3559) et 74 calques masqués (surtout des vecteurs masqués à l'intérieur des icônes) sont toujours présents dans le fichier au 04/11/2026.
- **`Sunny` duotone** : couleur secondaire mappée sur `--background-cycle-day-bold-default` (correspondance héritée de `WbSunny`, aussi utilisée par `Edit`), un token de fond, alors que `--icon-day` existe. À vérifier.
- **Descriptions Figma à republier** : la bibliothèque doit être publiée pour que les fichiers consommateurs voient les descriptions (ID Omnis + tags).
- **Figma, titres provisoires** : `CheckBoxMix` et `PhotoLibrary` ont « Signification » / « Example » comme titre et sous-titre (textes par défaut du gabarit). Écartés des tags.
- **Libellés de la page Figma saisis à la main** : ils peuvent diverger du CSV avec le temps. Le CSV fait foi.
- **Chatbot (21/12/2026)** : son set Figma portait l'ID Omnis de `Forum` (200007) dans sa description, sans doute à cause d'une copie. D'autres sets copiés peuvent avoir le même problème : auditer les doublons d'ID dans les descriptions Figma (`pnpm figma:descriptions` comparé au contenu de la page « ❖ Icons »). La description de Chatbot est à republier avec la bibliothèque.
- **Chatbot outlined 24 px décalé de 0,07 px** par rapport à filled et duotone (contour de la bulle à x = 2,069 au lieu de 2). Ce n'est pas visible, mais c'est à réaligner dans Figma.
- **Suggestion de tags par les développeurs** (commentaires Figma ?) : reportée, en attente du retour des devs.

## Contraintes Figma (06/11/2026)

- **Verrou de proportions absent** : aucun composant d'icône n'a `lockAspectRatio`. Les contraintes scale / scale gardent les proportions quand on redimensionne proportionnellement (Maj, ou outil Échelle K), mais un redimensionnement libre déforme encore l'icône. Piste : verrouiller les proportions sur les 2464 variantes (à valider avec Axel).
- **Nouvelles icônes** : rien n'empêche une icône ajoutée plus tard d'arriver avec des contraintes `CENTER` ou `MIN`. Piste : contrôle dans `fetch-icons.ts` (l'API REST expose `constraints`) qui avertit au `figma:sync`.
- **Gabarit `❖ _Icon/Template`** : 4 calques non scale (auto layout). Si les nouvelles icônes sont créées à partir de lui, le corriger aussi.
- **Logos importés** (`Icon/Comete`, `CometeLink`, `CometeOnTime`, `CometeBi`, `CometeAcademie`, `CometeMce`) : 44 sous-calques non scale dans les composants de la bibliothèque logos. Le test ×3 passe, mais à corriger à la source si un cas casse.
- **Prochain `figma:sync`** : les icônes corrigées apparaîtront comme modifiées (date de modification Figma), sans changement de SVG.

## Génération du script d'import Omnis (`scripts/generate-omnis-script.ts`, 30/10/2026)

- **Chemin de destination en dur** : `DEFAULT_OUT_DIR` pointe sur le Documents local d'Axel (`.../scripts by claude`). Un chemin perso figé dans un dépôt partagé est peu portable. Surchargeable par `$OMNIS_SCRIPTS_DIR` / `--out-dir`, mais à externaliser proprement (ex. `.env` non versionné) si d'autres contributeurs l'utilisent.
- **Couleurs thème clair uniquement** : le PNG est baké avec les valeurs `--icon-*` du thème clair (1re occurrence du CSS). Les icônes Omnis sont donc figées en clair. Si Omnis gère un thème sombre, prévoir une option `--theme dark`.
- **Source CSS tokens = checkout voisin** : comme `sync-colors`, le script lit `../../comete-design-tokens/build/css/comete-tokens.css`. Échoue si le dépôt voisin est absent ou non buildé (dépendance implicite entre dépôts). Envisager de lire la peer dep installée quand elle est présente.
- **Classeur non écrit automatiquement** : le script vérifie la cohérence (ID, nom) avec `data/omnis-icons.csv` mais n'y écrit pas (classeur SharePoint = source). L'ajout d'une ligne reste manuel (classeur + export CSV + `sync-omnis`). À réévaluer si on veut automatiser l'upsert CSV.
- **En-tête conforme à la skill, à valider côté Omnis** : l'en-tête `;<#>6829</#>` + base64 HTML est **byte-identique** à `entete()` de la skill `script-omnis-comete` (gabarit HTML reproduit à l'identique dans `generate-omnis-script.ts`) et le `.txt` passe `python omnis_script.py <script.txt>` (OK). Reste à exécuter **W_ANALYSE_SCRIPT** contre la librairie cible (1.5.3+) avant exécution : le script écrase toute modif postérieure à l'export (SCR-02). Note : le filigrane optionnel (nom poste + chemin lib) de `entete(poste, lib)` n'est pas renseigné (facultatif).
- **`omnis_script.py` introuvable sur le poste** (21/12/2026) : la skill `script-omnis-comete` n'est pas installée dans `~/.claude`, donc `ajout_icon_Chatbot_220016.txt` n'a pas été vérifié avec elle. Passer W_ANALYSE_SCRIPT avant de l'exécuter.
- **Duplication du gabarit en-tête** : le gabarit HTML + logique `entete()` est recopié de la skill (Python) vers `generate-omnis-script.ts` (TS). Si la skill fait évoluer son gabarit, les deux divergeront. Envisager un test qui compare la sortie au `entete()` de la skill quand elle est disponible.
- ~~**Pas de test automatisé**~~ : le format est dans `src/omnis-script.ts` (partagé avec l'Icon Explorer du DS depuis 0.18.0) et couvert par `src/omnis-script.test.ts`. Reste sans test : la rasterisation (resvg côté script, canvas côté Explorer), qui peut différer d'un pixel entre les deux.
- **Script lié à `oicons_page_slot_154`** (14/12/2026) : le script appelle `$import_icon(page,slot,id,bin,taille)`. Sur un oIcons plus ancien, il s'arrête (garde sur `pPage`, trace log) sans rien importer. Jouer `oicons_page_slot_154` avant tout script d'icône.
- **Ancien script rejoué sur `oicons_page_slot_154` : page parasite** (15/12/2026) : `ajout_icon_Service_180011.txt` (30/10, sans garde) appelle `$import_icon(180011,bin,16)`. Avec la signature (page,slot,id,bin,taille), oIcons a créé une page « 180011 » et posé l'ID 32 (la taille) sur son premier emplacement, sans image. `$import_icon` crée une page pour n'importe quel nom reçu. Parades à ajouter dans oIcons : refuser une page dont le nom ne suit pas « picts N » (sauf page vide), refuser un ID qui ne correspond pas à la règle page × 10000 + rang quand la page est imposée, et vérifier que `pBin` n'est pas vide. Tout ancien script d'icône encore en circulation est à retirer.
- **Contrôle `$getpageinfo` après `$seticonid`, à vérifier** : la doc de oIcons dit que le row reste à 0 sur une page « créée ou modifiée dans la même ouverture ». Un ID neuf sur un slot libre (iconid 0) passe par `$seticonid` puis `$getpageinfo` dans la même ouverture : `$import_icon` pourrait refuser l'import (« n'accepte pas les icônes de 16 px »). Pas de risque pour 180012 et 180013, déjà attribués dans picts 18. À tester sur une copie avec 180016.
- **Page créée sans emplacement ?** Quand la page imposée n'existe pas (picts 19 après 180020), `$newpage` la crée. Le nombre d'emplacements d'une page neuve n'est pas documenté : à 0, `$get_icon_slot` renvoie « l'emplacement 1 n'existe pas ». À tester avant le premier ID 19xxxx.
- **Placement automatique dangereux** (page vide, slot 0, ID absent de #ICONS) : `$get_icon_slot` prend la première page qui a un emplacement libre, page d'image comprise, et crée des pages d'image (`$newpage` argument 8 = 1). L'import échoue alors au contrôle des tailles. Le script n'impose pas de page pour les ID hors règle (`omnisIconSlot`), ce cas reste donc possible pour un ID ancien absent de #ICONS.
- **`pIconApp` fermé par `$import_icon`** : `$import_icon` ferme toujours l'ouverture de #ICONS en fin d'import, et la ferme aussi après création de page, même quand l'appelant lui a passé la sienne (`W_ICONS/import_svg_icon` dans une boucle). Les imports suivants de la boucle utilisent une ouverture fermée. Sans effet sur nos scripts, qui ne passent pas `pIconApp`.
- **Erreurs silencieuses** : traité en 0.18.1 (`OK message` en plus du trace log, W_WORKING fermée avant l'arrêt).
- **W_WORKING à vérifier dans Comète** : le schéma (`$open`, `$reference`, `$refresh(texte)`, `$close`) vient du code de COMETE-SQL, pas d'un essai. Vérifier au premier passage que la barre avance et que le texte change à chaque import.
- **Prochain ID libre calculé sur le classeur, pas sur Omnis** (14/12/2026) : `nextFreeOmnisId()` lit `data/omnis-icons.csv`. Un ID posé dans `#ICONS` sans passer par le classeur n'est pas vu, et deux personnes qui génèrent un script avant la mise à jour du classeur obtiennent le même ID. `$import_icon` écrase alors l'icône existante sans prévenir. Piste : faire chercher l'ID libre par le script lui-même (`$findiconid`), ou contrôler l'ID avant l'import.
- **Script `ajout_83_icones_180011_220015.txt` à jouer** (14/12/2026) : Service et les 82 icônes qui n'avaient pas d'ID, pages picts 18 à picts 22. Les pages 19 à 22 seront créées par oIcons : c'est le premier usage réel de la création de page et de `$seticonid` sur un slot libre (voir les deux risques ci-dessus). Le jouer d'abord sur une copie de la librairie et lire le trace log. Le script peut être rejoué : une icône déjà importée est retrouvée sur son ID.
- **License garde le viewBox de Material** (`0 -960 960 960`) : le seul composant non normalisé en 24 × 24. Sans effet visible (le viewBox est respecté), mais à régénérer depuis Figma au prochain `figma:sync`.
- **Spacing none recadré dans le code sans passer par le cache** (15/12/2026) : les 60 icônes corrigées dans Figma ont été mises à l'échelle dans `src/icons` (même calcul que dans Figma). Le cache `svg/` garde l'ancien dessin : `pnpm generate` sans `--only` le remettrait. Relancer `pnpm figma:sync` (FIGMA_TOKEN à renouveler) pour réaligner le cache sur Figma.
- **VisibilityBadge : dessin 16 px différent entre Figma et le code** (16×12,7 dans Figma, 16×11,6 dans le code après recadrage). Écart antérieur, à réaligner au prochain `figma:sync`.
- **Petits glyphes sans marge à 16 px** : Add, CloseSmall, Check, les pastilles et les flèches de tri gardent un dessin plus petit que 16 px, voulu à l'origine. Non touchés.
- **Cache `svg/` incomplet** : 27 icônes ajoutées sur un autre poste n'y sont pas. Le script Omnis rend désormais les SVG depuis les composants (`scripts/component-svg.ts`), mais `optimize`/`generate` dépendent toujours du cache.

## Dictionnaire Omnis (`src/omnis.ts`)

### Ouvert

- **130020 `VisibilityAll` « Lu par tous »** : icône masquée dans Figma, donc non validée. Hors paquet et hors dictionnaire (`KNOWN_UNMAPPED_IDS`) tant qu'elle n'est pas validée et rendue visible. Le classeur la référence déjà.
- **3 ID sans icône, en attente d'arbitrage design** + 1 ID d'icône retirée (liste `KNOWN_UNMAPPED_IDS` de `src/omnis-build.ts`) :
  - 150005 `Done` « Fait » : piste `Check` (Figma l'utilise pour « Bouton valider »).
  - 160019 `BrowserUpdatedNeutral` « Exécuter un script » : piste `BrowserUpdated` en couleur neutre (`subtle`).
  - 170004 `AlternateEmail` « Identifiants web » : icône supprimée de Figma le 04/11/2026 (seule une copie masquée reste). Choisir une icône de remplacement ou retirer l'ID.
- **Figma, bibliothèque à publier** : les renommages `Icon/VisibilityAll` (masquée) et `Icon/EmergencyHome` ne parviennent aux fichiers consommateurs qu'après publication de la bibliothèque Comète icons (action manuelle dans Figma).

### Résolu (04/11/2026)

- 180010 : icône dédiée `SignatureExpired` ajoutée depuis Figma (ex-`ExpiredSignature`, non mappé).
- `AlternateEmail` et sa variante `colored` non gérée : icône supprimée de Figma, retirée du paquet.
- `Sunny` (Figma) remplace `WbSunny`, `Reference` ajoutée, tag « Référence (commande) » retiré de `LabelImportant`.

### Résolu (21/10/2026)

- Classeur corrigé (copie OneDrive, XML des seules cellules visées, images en cellule préservées) : 6 noms alignés sur le paquet, ligne 180011 `WorkRange`, `Gif` « Fichier GIF », libellés 150018/150019 inversés. Instantané `data/omnis-icons.csv` vérifié identique au classeur.
- `Correspondance omnisId-svgName.csv` et dossier `Icônes/svg` (export de janvier 2025) archivés par Axel.
- Onglet « Export » du classeur : obsolète d'après Axel (onglet de travail antérieur au nouveau set). Ne pas l'utiliser comme source. Piste : le supprimer ou le renommer « Export (obsolète) » pour éviter toute confusion.
- **150018 / 150019** : libellés corrigés (noms confirmés par l'image Omnis d'origine en colonne « Old » : point vert en 150019, ancienne icône de 99990611 en 150018).
- Les états Omnis (cases à cocher disabled/critical, `StarFilled`) sont restitués par `variant` / `color` au lieu d'être perdus.
- `WorkRange` reçoit l'ID 180011.
- Sync : les nœuds masqués dans Figma (icône non validée) sont explicitement exclus par `fetch-icons.ts`, au lieu d'échouer par hasard à l'export.
- Dictionnaire généré par `pnpm sync-omnis` depuis un export CSV du classeur, avec test de fraîcheur et échec sur nom inconnu (fin de la copie figée à la main).
- `Security` (présente dans la frame Figma, jamais ajoutée) ajoutée au paquet.
- Figma : `Icon/AllVisibililty` renommée `Icon/VisibilityAll` (reste masquée, non validée). `Icon/Emergency home` renommée `Icon/EmergencyHome`.
- Doublons d'ID du classeur (`DateRange` 7009/180008, cases à cocher) : pas un défaut, plusieurs ID peuvent désigner la même icône. Un ID en double, lui, fait échouer le script.

## Dépendances et Renovate (évaluation du 04/12/2026)

Ticket Jira : PUIX-108.

- [ ] **Chaîne de build exposée** (`svgo`, `@resvg/resvg-js` en binaire natif, `tsup`/esbuild) : ce sont les seules dépendances à suivre, et Renovate peut le faire avec un seul PR groupé.
- [ ] **Version de pnpm différente** (10.32.1, contre 10.33.0 pour logos et illustrations).
- [ ] **Renovate inactif dans le design system** : le préalable à tout déploiement. Cause probable : app non installée, ou pas d'accès au registre privé `npm.pkg.github.com` (il faut un `hostRules` avec un PAT classique `read:packages`, chiffré).
- [ ] **Preset partagé** : une seule config pour les 5 dépôts (planification hebdo, devDependencies non majeures groupées et fusionnées automatiquement si la CI passe, majeures manuelles, `minimumReleaseAge` de 3 jours, `helpers:pinGitHubActionDigests`, `lockFileMaintenance` mensuel). La fusion automatique suppose une CI obligatoire sur `main`, ce qui reste à vérifier.
- [ ] **Actions GitHub non épinglées par SHA** (`@v5`) : c'est un risque pour la chaîne d'approvisionnement, surtout dans `publish.yml` qui détient le jeton de publication.

## Icônes utilisées par comete_webapp sans équivalent (revue du 10/12/2026)

Décisions prises dans l’artefact « Icônes webapp à remplacer ». Ajoutées en 0.16.0 hors Figma : AccountBalanceWallet, PhotoCamera (couvre aussi `camera_alt`), DisabledByDefault, Forum (couvre aussi `question_answer`), Login, Draft (ex `FileOther` de la webapp), ChatError, ChatSuccess, PowerPoint.

- [x] **Figma** (fait le 11/12) : ces 9 icônes n’existent pas dans le fichier Comète Icons Set. Les dessiner ou importer (`Icon/<Nom>`, 3 variantes × 2 espacements) pour que Figma reste la source.
- [ ] **ChatError, ChatSuccess, PowerPoint** reprennent le SVG maison de la webapp, identique pour outlined, filled et duotone (pas de vraie variante remplie ni d’accent duotone).
- [ ] **Test local en échec** (préexistant) : `src/tokens.test.ts` signale `--icon-comete` et `--icon-on-dark-surface-comete` dépréciés dans le checkout voisin de comete-design-tokens. La CI passe (garde ignorée sans checkout voisin). Retirer ces couleurs de `IconColor` est un changement cassant, à arbitrer.
- [ ] **Bump DS + Storybook** vers 0.17.0 (à lancer par Axel, le shell de Claude n’a pas de jeton registre).

## Audit outlined / filled / duotone (10/12/2026)

Principe : les trois variantes dessinent le même pictogramme. Outlined en contours, filled avec les formes pleines, duotone = tracé outlined plus une couleur d’accent. Comparaison par rendu (silhouettes 48 px) du code (`src/icons`) et de l’export Figma du 04/11 (cache `svg/`, le jeton REST renvoie 403 : à relancer avec `figma:sync -- --force` pour confirmer).

Suivi du 11/12/2026 (export Figma via le MCP, le jeton REST du `.env` a expiré : « Token expired ») :

Côté Figma :
- [x] **FilterList** : corrigé par Axel (curseurs dans les 3 variantes). Outlined 16 décalé de 0,33 px hors du cadre, recalé.
- [x] **FilterListOff** : corrigé par Axel dans Figma (13/12), code régénéré (0.17.0).
- [x] **DocumentIsSigned** : faux constat, Figma est correct (coche partout). Le cache `svg/` du 04/11 était périmé pour cette icône.
- [x] **ConfirmationNumber** : corrigé par Axel, code régénéré.
- [ ] **Duotone sans accent** : CalendarToday, FilterList, LocationOn, Nfc, Notifications, Schedule.
- [x] **Check, CheckSmall, Close, CloseSmall, DoneAll** : le disque plein du filled était une erreur. Filled remplacé par le dessin outlined dans Figma (11/12) et dans le code.
- [ ] **WifiOff filled 16** : tracé décalé de 0,86 px hors du cadre, recalé dans Figma (le code n’en dépend pas, cache non régénéré).
- [x] **SubcontractorFilter 16** : recadré par Axel dans Figma (13/12), code régénéré (0.17.0).
- [x] **Privacy** : ajoutée au paquet (0.17.0). Pas d’ID Omnis connu.
- [x] **CloseSmallCritical** : filled en disque plein, remplacé par le dessin outlined comme le reste de la famille Check / Close (Figma et code, 0.17.0).
- [x] **Duotone monochrome** (Female, Wifi, WifiOff) : voulu (Axel, 13/12).

Côté code (corrigé en 0.16.1, commit `277c0fb`) :
- [x] **Female** : filled = WifiOff, régénéré.
- [x] **New** : badge « NEW » régénéré (le cache était bon, seul le code était périmé).
- [x] **Label** : alignée sur Figma (LabelImportant renommée Label dans Figma). Label existait déjà dans le code comme icône Material hors Figma, elle prend le dessin Figma.
- [ ] **LabelImportant** : plus de source Figma. Garde le dessin de Label pour ne rien casser, à retirer dans une version qui l’annonce (vérifier ses usages avant).
- [x] **Accent duotone** : Instruction, Today, Wifi, WifiOff régénérées.
- [x] **Edit** : accent duotone en `--icon-warning-subtle` (tokens 0.85.0). Publier les tokens 0.85.0 avant les icônes 0.17.0, sinon l’accent disparaît.
- [x] **Sunny** : accent duotone lié à `icon/cycle/day` dans Figma (Axel, 13/12), code régénéré (0.17.0).
- [x] **36 icônes du code absentes de Figma** : ajoutées dans Figma le 11/12 depuis les tracés du code (catégorie de leurs tags, sinon nouvelle catégorie « To sort »). Duotone = outlined pour l’instant, accent à poser par Axel. Pense à publier la bibliothèque Figma.
- [x] **Filled identique à l’outlined** (Delete, UploadFile, Agency, CorporateFlare, Shelves, Newspaper, EditorSearch, FlipToFront, ChatError, ChatSuccess) : voulu ou sans importance (Axel, 11/12).
