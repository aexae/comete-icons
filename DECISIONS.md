# Décisions

## 21/12/2026 : icône Chatbot, ID Omnis 220016 (0.20.0)

- **Demande** (Axel) : ajouter `Icon/Chatbot` (Figma `2501:584`, section Communication) au paquet, avec le prochain ID Omnis libre, à reporter aussi dans Figma.
- **ID** : 220016, donné par `pnpm omnis:script --next-id` (page 22, rang 16). Ligne ajoutée dans `data/omnis-icons.csv`, puis `pnpm sync-omnis`.
- **ID erroné dans Figma** : la description du set indiquait « Omnis : 200007 », l'ID de `Forum` (le set a sans doute été copié de Forum), et le calque « Example » contenait « ? ». Les deux sont passés à 220016. La description reprend les tags du CSV.
- **Tags** : `IA | Assistant | Assistant virtuel | Communication`. « Chatbot » a été retiré : c'est le nom technique, déjà pris en compte par la recherche.
- **Export** : le jeton REST du `.env` a expiré (403 « Token expired »). Les 6 SVG ont donc été exportés par le MCP Figma (`exportAsync` en SVG, texte vectorisé, sans attribut id, traits simplifiés, comme l'API REST), puis traités par `optimize`/`generate --only Chatbot`. Couleurs : `#49585B` (primaire) et `#0076D8` → `--icon-information`, deux couleurs déjà prises en charge.
- **Script Omnis** : `ajout_icon_Chatbot_220016.txt` (16 px duotone/none, 32 px duotone/default).

## 15/12/2026 : spacing none qui remplit 16 px, 16 px Omnis en duotone (0.19.0)

- **Cause** : dans Figma, le spacing none de 60 icônes n'était que le dessin 24 px réduit aux 2/3 (marge conservée), d'où des icônes trop petites dans `#ICONS` (Login à 12 px sur 16). DominoMask et ComedyMask avaient été construites de la même façon.
- **Correction (Axel)** : le dessin remplit le cadre de 16 px (plus grand côté = 16), centré, comme Logout. Appliqué dans Figma et dans `src/icons` par le même calcul. Les chevrons deviennent aussi grands que les autres icônes en spacing none.
- **Omnis** : le 16 px est toujours exporté en duotone, spacing none (règle d'Axel), le 32 px reste en duotone spacing default.

## 15/12/2026 : W_WORKING dans les scripts Omnis (0.18.1)

- **Règle (Axel)** : dans tout script Comète, un traitement qui peut dépasser 2 s est entouré de `W_WORKING`, avec un message clair sur l'étape en cours. Le script d'import `#ICONS` affiche une étape par import (« Import de DominoMask (ID 180012), icône 1 sur 2, 16 px ») et ferme la fenêtre avant chaque sortie.
- **Erreurs visibles** : en plus du trace log, un `OK message` dit pourquoi l'import s'arrête (oIcons trop ancien, erreur d'import).
- **Corps en Latin-1** pour les accents des messages : `omnisScriptBytes` écrit les octets, le DS doit l'utiliser pour le téléchargement (un Blob de chaîne serait en UTF-8).

## 14/12/2026 : DominoMask et ComedyMask, script Omnis partagé sur oIcons page et slot (0.18.0)

- **Demande** (Axel) : ajouter `domino_mask` et `comedy_mask` de Material Symbols à Figma et au code, sur les deux prochains slots libres de `#ICONS`, et produire le script Omnis qui les ajoute.
- **Noms** : DominoMask et ComedyMask, le nom Material en PascalCase. Filled = `FILL@1` de Material. Duotone sans accent.
- **Tags** : « Anonyme | Anonymisation | Masque » (DominoMask) et « Anonyme | Pseudonymisation | Masque de théâtre » (ComedyMask), rangée Visibility & access (dans Figma, après Privacy).
- **ID** : Service garde 180011 (Axel). DominoMask 180012, ComedyMask 180013, slots libres du classeur dans picts 18.
- **Figma** : chaque set porte son ID Omnis dans le calque gris sous son titre et dans sa description.
- **Figma** : le calque gris sous le titre de chaque set porte désormais l'ID Omnis (« Sans ID Omnis » sinon), car la recherche de Figma ne lit pas les descriptions. Icônes masquées non touchées.
- **Format du script dans `src/omnis-script.ts`**, exporté : `pnpm omnis:script` et le bouton de l'Icon Explorer du DS produisent le même texte. Plusieurs icônes par script.
- **Signature `oicons_page_slot_154`** : `$import_icon(page,slot,id,bin,taille) Returns err`. Page et slot imposés quand l'ID suit la règle `page × 10000 + rang` (pages 13 et 15 et suivantes, vérifié dans le classeur), sinon page vide et slot 0. Garde de version sur `pPage`, arrêt à la première erreur avec trace log, sans message (exécution sans surveillance).
- **`data/omnis-icons.csv` fait foi** (Axel, 14/12/2026) : le classeur « Signification et usage des icônes.xlsx » est archivé (« _archives/Migration de IconExperience vers le set Comète.xlsx »). La version 154 de Comète embarque le set complet. Le classeur ne sert plus qu'aux développeurs des versions 152 et 153 encore en production : un script qui y a besoin d'une nouvelle icône réutilise l'ID d'une icône existante en 152/153 et prend la nouvelle icône en 154.
- **Un ID Omnis pour chaque icône du paquet** (Axel) : les 82 icônes sans ID, Label comprise, prennent les slots suivants dans l'ordre alphabétique, 180014 à 180020 puis picts 19 à picts 22 (190001 à 220015). Un seul script les importe avec Service.
- **Doublons supprimés (cassant)** : PhotoCamera, doublon de Camera (son tag « Prendre une photo » passe sur Camera). Reference, renommée LabelImportant dans Figma : LabelImportant (99990704) reprend son dessin, le chevron. L'ancien dessin de LabelImportant était celui de Label.
- **Couleur `comete`** : pointe sur `--icon-comete-primary` (et ses variantes sur surface sombre ou claire), nom de prop inchangé. `sync-colors` relancé : ajoute `cometeSecondary`, `cycleDay`, `cycleNight` et `warningSubtle`.
- **SVG du script Omnis rendus depuis les composants** (`scripts/component-svg.ts`), source qui fait foi, plutôt que depuis le cache `svg/` non versionné. Sortie identique octet pour octet pour les icônes présentes dans le cache. Le canevas 32 px imbrique le SVG d'origine pour garder son viewBox.
- **Prochain ID libre** (`nextFreeOmnisId`, `pnpm omnis:script --next-id`) : rang suivant le plus grand ID de la dernière page, page suivante quand elle est pleine. Calculé sur le classeur, voir TODO.md.

## 13/12/2026 : tags `rfe` et `dpae` (0.17.1)

- **Demande** (Axel) : tag `rfe` sur les icônes liées à la facturation, `dpae` sur les icônes PreEmploymentDeclaration.
- **`rfe`** (12 icônes) : BillPackages, InvoiceBillableClients, InvoiceCancellation, InvoiceCredit, Invoices, InvoicesExport, InvoicesProofs, InvoiceStatusCheck, InvoiceToApprovedPlatform, InvoiceValidation, LastInvoice, ValidatedInvoices. Exclues : les tarifs facturables (UnvaluedBillableRates, UnvaluesCharges) et les devis (Quote, QuoteToOrder), qui ne sont pas des factures.
- **`dpae`** (5 icônes) : PreEmploymentDeclaration et ses quatre statuts (Missed, Pending, Refused, Valid).

## 02/12/2026 : couleurs calées sur les tokens 0.53.0 (0.15.0, CASSANT)

- **Décision** (Axel) : « traite les icones » après le calage des tokens sur Figma. Les icônes du neutre passent en `--icon-neutral-<niveau>`, `--icon-brand-default` et `--icon-comete-default` deviennent `--icon-brand` et `--icon-comete`.
- **API conservée pour le neutre** : `default`, `subtle`, `subtlest` et `bold` gardent leur nom et pointent sur `--icon-neutral-bold`, `-subtle`, `-subtlest` et `-boldest`. Le DS les utilise partout, un renommage casserait tous les appels.
- **Retirés (cassant)** : `day`, `night`, `brandBoldest` et `cometeBoldest`, retirés ou dépréciés dans Figma. Aucun usage dans le DS. `sync-icon-colors` ignore désormais tout token déprécié, sauf `disabled`, encore lu par le DS (InputContext).
- **Ajoutés** : `on-dark-surface-<couleur>` et `on-light-surface-<couleur>` pour les 11 couleurs (comete, brand, statuts, accents), en kebab-case comme `on-dark-surface`.
- **Duotone** : `#6f8488` → `--icon-neutral-subtlest`. `#0060b0` (NightLight) → `--icon-information` (`--icon-night` retiré, même bleu 600 en clair, 300 au lieu de 400 en sombre). `#feb939` (Sunny) → `--background-warning-bold-default` (valeur identique à `--background-cycle-day-bold-default`, déprécié). Les fichiers `src/icons/*.tsx` sont mis à jour par remplacement exact de la chaîne, ce qu'aurait produit `pnpm optimize && pnpm generate` (les SVG sources ne sont pas versionnés).
- **Peer** : `@aexae/comete-design-tokens` >= 0.53.0.
- **Garde** : `src/tokens.test.ts` vérifie chaque `var(--…)` contre le CSS des tokens (checkout voisin, ignorée s'il est absent, donc pas en CI tant que le dépôt n'a pas l'accès au paquet).

## 20/11/2026 : liste exécutable `ICON_COLORS`, `IconColor` dérivé (0.14.0)

- **Décision** : le paquet exporte `ICON_COLORS`, tableau `as const` des couleurs d'icône (trié, généré par `pnpm sync-colors` depuis les tokens `--icon-*`). `IconColor` devient `(typeof ICON_COLORS)[number]` : même union qu'en 0.13.0 (24 valeurs, liste inchangée), mais désormais disponible à l'exécution.
- **Raison** : le design system construisait ses contrôles Storybook (`argTypes.options` du composant `Icon`) à partir d'une liste recopiée à la main, qui dérivait à chaque ajout de couleur. Avec une liste exécutable, le DS dérive ses contrôles du paquet, plus de double saisie, et le type reste la seule source de vérité.
- **Garde** : `src/colors.test.ts` vérifie que `ICON_COLORS` est triée, sans doublon, et coïncide exactement avec les classes `.comete-icon--*` de `icons.css`. `pnpm generate` relit `ICON_COLORS` dans `types.ts` (plus l'union) et la réémet à l'identique.
- **Compatibilité** : ajout pur (bump mineur). Aucun changement pour les consommateurs de `IconColor`.

## 20/11/2026 : couleurs `on-light-surface` et `on-dark-surface` (0.13.0)

- **Changement cassant** : la couleur `on-warning` devient `on-light-surface`, suite au renommage des tokens 0.33.0 (`--icon-on-warning` devient `--icon-on-light-surface`). Nouvelle couleur `on-dark-surface` (`--icon-on-dark-surface`, blanc fixe sur les surfaces sombres fixes : navy Comète, fond critical bold). Les deux restent en kebab-case, comme l'ancien `on-warning`.
- **Peer dependency** : `>=0.33.0`.
- **Migration** : remplacer `color="on-warning"` par `color="on-light-surface"`.

## 20/11/2026 : couleurs `brand` et `comete` rebranchées sur les tokens (0.12.0)

- **Constat** : `icons.css` lisait `--icon-brand` et `--icon-comete`, renommés en `--icon-brand-default` / `--icon-brand-boldest` et `--icon-comete-default` / `--icon-comete-boldest` dans les tokens 0.26.0. La variable n'existant plus, `color` était ignorée et les icônes `color="brand"` ou `color="comete"` prenaient la couleur du texte parent.
- **Décision** : `sync-colors` associe le niveau `-default` au nom historique (`brand`, `comete`), l'API `IconColor` ne change donc pas. Les niveaux `-boldest` deviennent deux nouvelles couleurs, `brandBoldest` et `cometeBoldest` (ajout, d'où le bump mineur 0.12.0).
- **Peer dependency** : `>=0.26.0`, première version des tokens qui fournit `--icon-brand-default`. `>=` plutôt que `^` car en 0.x, `^` bloque sur la mineure.
- **Limite** : aucun test ne vérifie que chaque `var(--icon-*)` de `icons.css` existe dans les tokens (ils ne sont pas installés dans ce dépôt, seulement lus dans le checkout voisin par le script). Cf. TODO.

## 19/11/2026 : peer `@aexae/comete-design-tokens` élargi à `>=0.17.0`

- **Décision** : la peer dependency passe de `^0.17.0` à `>=0.17.0` (package.json et README).
- **Raison** : en 0.x, `^0.17.0` ne couvre que 0.17.x. Le design system installe les tokens 0.23.0, d'où un avertissement « unmet peer » à chaque `pnpm install`. Le paquet ne dépend que de l'existence de ses tokens de couleur, présents depuis 0.17.0.
- **Remplacée** le 02/12/2026 par la peer `>=0.53.0` (0.15.0).

## 06/11/2026 : contraintes des icônes Figma en scale / scale

- **Décision** : tout calque visible d'une icône visible (`Icon/*`, page « ❖ Icons ») a des contraintes `SCALE` / `SCALE`, pour qu'une instance redimensionnée garde ses proportions sans casser.
- **Constat** : 924 calques sur 2464 variantes visibles ne l'étaient pas (surtout `SCALE`/`CENTER` sur des vecteurs, quelques `MIN`/`MIN` et `CENTER`/`CENTER`). Tous corrigés via `use_figma`. Seules les contraintes changent, pas la géométrie : le SVG exporté est identique.
- **Vérification** : une instance de chacune des 2464 variantes, agrandie ×3, garde la position et la taille relatives de chaque calque (écart < 2 %). Instances de test supprimées.
- **Hors périmètre** : icônes et calques masqués (non validés, jamais touchés), gabarit `❖ _Icon/Template` (auto layout, ce n'est pas une icône), sous-calques des logos importés d'une autre bibliothèque (non modifiables ici, et le test ×3 passe).

## 04/11/2026 : alignements Figma → paquet (0.11.0)

- **`SignatureExpired`** ajoutée depuis Figma (1804:1604) : document soumis à une signature électronique qui a expiré. C'est l'icône attendue pour l'ID 180010, auparavant non mappé sous le nom `ExpiredSignature`. Classeur (C351) et instantané renommés `SignatureExpired`.
- **`Sunny`** (Figma 620:7812) remplace **`WbSunny`** (icône Material ajoutée hors Figma). ID 99990806 renommé dans le classeur (C107) et l'instantané. Le nom Figma fait foi.
- **`Reference`** ajoutée depuis Figma (620:3009), distincte de `LabelImportant`. Le tag « Référence (commande) » est retiré de `LabelImportant`. Pas d'ID Omnis attribué (jamais deviné).
- **`AlternateEmail` retirée du paquet** : Axel l'a supprimée de Figma, il n'en reste qu'une copie masquée (620:4944), donc non validée. ID 170004 passe dans `KNOWN_UNMAPPED_IDS`. `Videocam` supprimée de Figma (jamais dans le paquet).
- **Changement cassant** : `WbSunny` et `AlternateEmail` ne sont plus exportées (remplacer `WbSunny` par `Sunny`). Bump mineur 0.11.0.
- **Non régénérées** : le sync a récupéré une version Figma nouvelle ou modifiée de `CalendarToday`, `Camera`, `Female`, `New`, `Service`, `Today`, `Wifi`, `WifiOff`. Laissées telles quelles (hors demande), cf. TODO.

## 30/10/2026 : tags de recherche des icônes

- **Décision** : tags d'usage stockés dans `data/icon-tags.csv` (CSV propre, une rangée par icône, relu en PR), générés en `src/tags.ts` par `pnpm sync-tags`, publiés dans le paquet avec `searchIcons` (nom, tags, ID Omnis, sans accents ni casse).
- **Contexte** : dans l'explorer Storybook, le nom technique (souvent Material) ne dit rien de l'usage dans Comète. Axel refuse le classeur SharePoint comme source directe (trop de bruit) : il ne sert qu'à l'amorçage.
- **Amorçage** : colonne « Signification » du classeur (lignes « Remplacé par… » et mentions « remplacer par » écartées, colonne « Remarques design / dev » écartée car surtout des codes internes) + titre, exemple et section de chaque icône sur la page Figma 620:2966 (exemples « ??? » et « Example » écartés).
- **Publication dans le paquet** (pas seulement Storybook) : une application Comète peut réutiliser la même recherche. `search.ts` n'importe que des données, aucun composant.
- **Figma** : les ID Omnis et les tags seront recopiés dans la description de chaque composant (cherchable dans le panneau Assets), depuis le CSV. Le CSV reste la source.
- **Reporté** : comment les développeurs suggèrent ou renseignent des tags (piste : commentaires Figma). Axel leur pose la question.
- **04/11/2026, relecture d'Axel** : retrait des tags en forme de chemin d'accès à une fonctionnalité (« Plan. > Menu vacation »), refusés désormais par `sync-tags`. Les sections Figma en anglais restent des tags. Les tags d'écran (« Fenêtre agent ») sont conservés.
- **04/11/2026, exemples d'usage retirés** (règle d'Axel) : les sous-titres gris de la page Figma (« Fenêtre agent », « Raccourcis personnels », « Plateforme »…) sont des exemples d'endroits où l'icône est utilisée, pas des tags. CSV reconstruit une fois depuis les sources actuelles (significations du classeur + titres et sections Figma), car le classeur avait évolué depuis l'amorçage : 391 tags retirés, 17 ajoutés.
- **04/11/2026, descriptions Figma écrites** : 408 composants `Icon/*` visibles (`pnpm figma:descriptions` + `use_figma`). Les anciennes descriptions `Icon/Site` (« Test ») et `Icon/Preview` (« 99990114 », qui est en réalité l'ID de `Visibility`) sont remplacées.

## 30/10/2026 : renommage WorkRange → Service + pipeline de script Omnis

- **Décision 1 — renommage** : l'icône `WorkRange` (Figma `1969:1124`, « Période de travail / Service ») est renommée **`Service`**. Les noms `WorkRange` et `ViewTimeline` sont abandonnés au profit de `Service` (décision d'Axel). L'ID Omnis `180011` est réaffecté de `WorkRange` à `Service` (classeur + `data/omnis-icons.csv` + `omnis.ts`).
- **Contexte** : Axel a d'abord demandé `chart_gantt` (inexistant dans Material Symbols), puis `view_timeline`. J'ai ajouté `ViewTimeline` depuis Material Symbols, mais il s'agit de la **même icône** que `WorkRange` déjà présente (même glyphe Gantt). Le duotone de WorkRange est le bon (barres `var(--icon-information)`, cadre `currentColor`), celui de ma version Material Symbols était monochrome. Le design qui fait foi est donc le Figma `1969:1124` = l'ancienne `WorkRange`. `ViewTimeline` (Material Symbols) a été supprimée.
- **Changement cassant** : `WorkRange` et `ViewTimeline` ne sont plus exportées par le paquet ; utiliser `Service`.
- **Décision 2 — pipeline Omnis** : nouveau `scripts/generate-omnis-script.ts` (`pnpm omnis:script --only Nom --omnis-id ID`). Génère le script Omnis `ajout_icon_Nom_ID.txt` (format `W_SCRIPT/script_icon` : PNG hex par paquets de 5000 octets, `oIcons.$import_icon`). Importe l'icône en **16 px outlined/none** et **32 px duotone/default** (glyphe 24 centrée dans 32, Omnis ne connaît pas le 24). Couleurs résolues depuis le CSS tokens voisin (clair) ; rasterisation via `@resvg/resvg-js` (ajouté en devDep). L'ID Omnis est un paramètre **obligatoire** (jamais deviné) ; le script avertit en cas de divergence avec le CSV mais n'écrit pas le classeur (il reste la source).
- **Décision 2b — en-tête Comète** : conformément à la skill `script-omnis-comete` (dossier `skills/script-omnis-comete`), ligne 1 `;<#>6829</#>` + base64 d'une description HTML (UTF-8), corps en Windows-1252, CR seul, sans BOM. Vérifié dans la source `C_SCRIPTS` : le chargeur n'exige que le préambule `;<#>6829</#>` (sinon « Format de script incorrect ») ; la description est informative (défaut auto, surchargeable par `--description`). Le gabarit HTML de `entete()` de la skill a été reproduit à l'identique dans `generate-omnis-script.ts` : l'en-tête produit est **byte-identique** à `omnis_script.entete()` (2232 caractères) et le `.txt` passe le vérificateur de la skill (`python omnis_script.py <script.txt>` → OK).
- **Décision 3 — bouton Storybook** : reporté (Axel : « pipeline d'abord »). À faire ensuite dans `Icon.stories.tsx` (rendu PNG + hex côté navigateur).
- **Livré pour Service** : `ajout_icon_Service_180011.txt` déposé dans « scripts by claude ».
- **Statut** : livré en **0.10.0** (bump mineur car changement cassant : WorkRange/ViewTimeline retirées).

## 21/10/2026 : ajout de l'icône WorkRange

- **Décision** : ajout de `WorkRange` (Figma node 1969:1124, « Période de travail / Service ») via `figma:sync` puis `optimize`/`generate --only WorkRange`.
- **Contexte** : demande d'Axel. ID Omnis attribué : 180011 (premier ID libre du classeur, page 18).

## 21/10/2026 : dictionnaire ID Omnis → icône

- **Décision** : `src/omnis.ts` exporte `omnisIcons` (`ID numérique → { name, variant?, color? }`, contrôlé par `satisfies`), `omnisUnmappedIds` et `getIconByOmnisId(id: number | string)`.
- **Contexte** : source = onglet « Liste des icônes » du classeur SharePoint « Signification et usage des icônes.xlsx ». La page Figma des usages (620:2966) ne contient pas d'ID Omnis. Elle a servi à résoudre par leur libellé les noms du classeur absents du paquet.
- **Règles retenues** :
  - Format `{ name, variant?, color? }` (choix d'Axel) : les ID d'état Omnis gardent leur sens (2515 → `CheckBox` en `disabled`, 130009 → `Star` en `filled`). Le disabled prime sur critical (toutes les couleurs suivent le disabled).
  - Noms corrigés seulement avec une preuve Figma (même libellé) : `NotificationAdd→NotificationsAdd`, `ArrowBackwardIos→ArrowBackwardIosNew`, `Orders→Order`, `Ai→Sparkle`, `Forms→FormEdit`, `Break→ClockingBreak`. Correction portée dans le classeur plutôt que par une table d'alias dans le code.
  - `Done`, `BrowserUpdatedNeutral`, `ExpiredSignature` laissés non mappés (choix d'Axel), suivis dans TODO.md.
  - Fichier **généré** par `pnpm sync-omnis` depuis un export CSV du classeur (instantané `data/omnis-icons.csv`), exclu de Biome, avec test de fraîcheur. Raison : éviter la dérive d'une copie figée à la main. Un nom inconnu fait échouer le script.
  - L'export Omnis est écrit par `generate-components.ts` pour survivre à la régénération de `index.ts`.

## 21/10/2026 : ajout de VisibilityAll et Security

- **VisibilityAll** (130020 « Lu par tous ») : composant Figma `Icon/AllVisibililty` (800:3559), dans un conteneur masqué (cf. « corrections Figma »). L'API Figma renvoie `null` à l'export SVG de ce nœud. SVG reconstruits depuis la géométrie vectorielle (`geometry=paths`), méthode validée en reconstruisant `WorkRange` à l'identique, puis pipeline standard `--only`. Choix d'Axel : importer sous le nom correct `VisibilityAll`.
- **Security** : présente dans la frame cible (ramenée par le sync du 21/10/2026), ajoutée pour ne pas laisser le paquet en retard sur Figma.

## 21/10/2026 : corrections des sources externes

- **Décision d'Axel** : corriger directement le classeur Excel et le fichier Figma.
- **Excel** : le fichier fait 5 Mo (limite d'écriture de l'outil SharePoint : 1 Mo) et contient des images en cellule (`richData`) qu'une bibliothèque type openpyxl détruirait. Modification de la copie OneDrive locale au niveau XML : seuls `sharedStrings.xml` et `sheet1.xml` changent, nouvelles chaînes ajoutées en fin de table. Sauvegarde préalable hors OneDrive, plus l'historique des versions SharePoint.
- **Onglet « Export »** : obsolète (onglet de travail antérieur au nouveau set, confirmé par Axel). Non modifié. Seul « Liste des icônes » fait foi.
- **Archives** : `Correspondance omnisId-svgName.csv` et le dossier `Icônes/svg` archivés par Axel.
- **CriticalDot / PositiveDot** : on corrige les libellés, pas les noms. Preuve : l'image Omnis d'origine (colonne « Old ») de 150019 est un point vert, celle de 150018 l'ancienne icône de 99990611.

## 21/10/2026 : corrections Figma

- **Cause réelle** de l'absence de `AllVisibililty` : son conteneur (800:3558) était masqué. Figma refuse d'exporter un nœud sous un parent masqué, d'où l'export `null` et l'absence au sync. La composante était bien dans la frame cible, aucun déplacement nécessaire.
- **Décision** : conteneur rendu visible (seul un autre conteneur est masqué, un doublon de `AlternateEmail`, donc pas de convention « masqué = retiré »), composant renommé `Icon/VisibilityAll`. `Icon/Emergency home` renommé `Icon/EmergencyHome` (0 instance locale, composant du paquet inchangé).
- `VisibilityAll` du paquet régénérée depuis l'export officiel, la reconstruction géométrique n'est plus utilisée.

## 21/10/2026 : icône masquée = icône non validée (règle d'Axel)

- **Règle** : dans Figma, une icône masquée (elle ou l'un de ses conteneurs) est une icône pas encore validée. Elle ne doit jamais être exportée dans le paquet.
- **Conséquences** :
  - Annule la décision « conteneur rendu visible » ci-dessus : 800:3558 remasqué. Le renommage `Icon/VisibilityAll` (correction de la faute) est conservé.
  - `VisibilityAll` retirée du paquet (composant, `index.ts`, `types.ts`, `registry.ts`, cache `svg/`, manifeste). 130020 passe dans `KNOWN_UNMAPPED_IDS`.
  - `fetch-icons.ts` ignore désormais tout sous-arbre `visible: false`. Avant, l'exclusion n'était qu'un effet de bord (export Figma vide, compté comme erreur).

## 2026-12-10 : icônes ajoutées pour la migration de comete_webapp (0.16.0)

- **Décision** : ajout hors Figma de AccountBalanceWallet, PhotoCamera, DisabledByDefault, Forum, Login, Draft (Material Symbols) et ChatError, ChatSuccess, PowerPoint (SVG maison de la webapp, identiques dans les 3 variantes).
- **Contexte** : revue des icônes de la webapp absentes du paquet (artefact « Icônes webapp à remplacer »). `camera_alt` et `question_answer` étant des alias Material de `photo_camera` et `forum`, une seule icône couvre chaque paire. `FileOther` devient `Draft` (note de la revue). Les noms suivent ceux déjà en place (`Pdf`, `Word`, `Excel`, d’où `PowerPoint`).
- **Suite** : dessiner ces icônes dans Figma, migration de Link suivie dans CW-22622.

## 2026-12-11 : suites de l’audit outlined / filled / duotone

- **Filled de Check, CheckSmall, Close, CloseSmall, DoneAll** : même dessin que l’outlined. Le disque plein était une erreur (Axel). Corrigé dans Figma et dans le code.
- **LabelImportant renommée Label** dans Figma pour suivre Material Symbols. Dans le code, Label prend le dessin Figma, LabelImportant le garde aussi en attendant son retrait annoncé.
- **Icônes du code absentes de Figma** : ajoutées dans Figma à partir des tracés du code (36 icônes). La catégorie vient du dernier tag quand il en désigne une, sinon « To sort ». Le duotone sera repris par Axel.
- **Filled identique à l’outlined sur des formes fermées** : accepté (voulu ou sans importance).
- **Jeton Figma REST expiré** : export fait par le MCP Figma (`exportAsync`), même format que l’API REST. Un nouveau jeton est nécessaire pour `figma:sync`.

## 2026-12-13 : suite de l’audit (0.17.0)

- **CloseSmallCritical** : filled = outlined, comme Check, CheckSmall, Close, CloseSmall et DoneAll.
- **Duotone d’une seule couleur** (Female, Wifi, WifiOff) : voulu, pas de tracé neutre imposé.
- **Figma et code doivent être complets** : toute icône visible dans Figma est dans le paquet et inversement (Privacy ajoutée au paquet, 36 icônes du code ajoutées dans Figma).
- **Niveau `subtle` des couleurs d’icône** : validé pour les rôles de statut, réservé aux accents duotone (le tracé neutre porte la forme). Premier usage : l’accent jaune d’Edit.
- **ID Omnis des icônes ajoutées dans Figma** : repris de `data/omnis-icons.csv` (seule CalendarProfile en a un, 180006), jamais devinés.
