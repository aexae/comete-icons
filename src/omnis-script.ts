/**
 * Script d'import Omnis d'icônes dans `#ICONS` (Comète desktop).
 *
 * Module sans dépendance Node : utilisé par `scripts/generate-omnis-script.ts`
 * (PNG rasterisés par resvg) et par l'Icon Explorer du Storybook (PNG rasterisés
 * par un canvas). La rasterisation reste chez l'appelant, ce module ne fait que
 * le format.
 *
 * Format (cf. `W_SCRIPT/script_icon` et la skill script-omnis-comete) :
 *   - ligne 1 : `;<#>6829</#>` + base64 (UTF-8) d'une description HTML. Sans ce
 *     préambule, Comète refuse le script (« Format de script incorrect ») ;
 *   - déclaration des variables locales `oIcons`, `bin` et `err` de `C_SCRIPTS/executed` ;
 *   - garde de version : le script s'arrête si `oIcons.$import_icon` n'a pas le
 *     paramètre `pPage` (oIcons antérieur à `oicons_page_slot_154`). L'ancienne
 *     signature `(id,bin,taille)` lirait l'ID comme nom de page et la taille comme ID ;
 *   - par icône et par taille : PNG encodé en hex par paquets de 5000 octets
 *     (`binfromhex` / `bytecon`), puis
 *     `oIcons.$import_icon(page,slot,id,bin,taille) Returns err`. La page et le slot
 *     sont imposés quand l'ID suit la règle `page × 10000 + rang` (« picts 18 », 13
 *     pour 180013). Sinon page vide et slot 0 : l'icône reste où elle est, ou part
 *     en placement automatique si elle est absente. Le script s'arrête à la
 *     première erreur renvoyée, sans message (exécution sans surveillance), avec
 *     une ligne dans le trace log ;
 *   - lignes séparées par CR seul, corps Latin-1 (compatible Windows-1252), sans BOM ;
 *   - traitement long entouré de W_WORKING, avec un message par étape.
 */

import { omnisIcons, omnisUnmappedIds } from "./omnis";

/** Code de vérification Comète : un script `;<#>6829</#>…` se charge sans code. */
const PIN_CODE = "6829";
/** Omnis découpe le binaire par pas de 5000 octets avant l'encodage hex. */
const BYTES_PER_CHUNK = 5000;
/** Le format script Omnis sépare les lignes par un CR seul. */
const CR = "\r";

/**
 * Nombre de slots d'une page `#ICONS`. Un ID s'écrit `page × 10000 + rang`
 * (180001 = page 18, rang 1).
 */
export const OMNIS_SLOTS_PER_PAGE = 20;
/** Les ID `9999xxxx` forment une série à part, hors des pages numérotées. */
const SPECIAL_SERIES_FROM = 99_990_000;
/**
 * Pages « picts N » dont les ID suivent la règle `N × 10000 + rang` (classeur
 * « Signification et usage des icônes », vérifié le 14/12/2026). Les autres pages
 * (1 à 12, 14, multistate, Edition…) portent des ID sans rapport avec leur nom.
 */
const CONVENTION_PAGES_FROM = 15;
const CONVENTION_EXTRA_PAGES = new Set([13]);

/** Page et slot imposés à l'import, quand l'ID suit la règle des pages récentes. */
export interface OmnisIconSlot {
  /** Nom de la page dans l'éditeur d'icônes, ex. « picts 18 ». */
  page: string;
  /** Emplacement dans la page, 1 = premier. */
  slot: number;
}

/**
 * Page et slot d'un ID Omnis (« picts 18 », 13 pour 180013), ou `undefined` si
 * l'ID ne suit pas la règle : l'import se fait alors sans page imposée.
 */
export function omnisIconSlot(omnisId: number): OmnisIconSlot | undefined {
  if (!Number.isInteger(omnisId) || omnisId >= SPECIAL_SERIES_FROM)
    return undefined;
  const page = Math.floor(omnisId / 10_000);
  const rank = omnisId % 10_000;
  const isConventionPage =
    page >= CONVENTION_PAGES_FROM || CONVENTION_EXTRA_PAGES.has(page);
  if (!isConventionPage || rank < 1 || rank > OMNIS_SLOTS_PER_PAGE)
    return undefined;
  return { page: `picts ${page}`, slot: rank };
}

/** Une icône à importer : ses deux PNG, 16 px et 32 px, toujours en duotone. */
export interface OmnisScriptIcon {
  name: string;
  omnisId: number;
  /** PNG 16 × 16, variante duotone, spacing none (règle Omnis). */
  png16: Uint8Array;
  /** PNG 32 × 32, variante duotone, glyphe 24 px centrée. */
  png32: Uint8Array;
}

/**
 * Prochain ID Omnis libre : rang suivant le plus grand ID de la dernière page
 * numérotée, ou rang 1 de la page suivante quand elle est pleine. Calculé sur
 * les ID connus du paquet (`data/omnis-icons.csv`) :
 * un ID posé dans Omnis sans passer par ce fichier n'est pas vu.
 */
export function nextFreeOmnisId(
  usedIds: Iterable<number> = [
    ...Object.keys(omnisIcons).map(Number),
    ...omnisUnmappedIds,
  ],
): number {
  let max = 0;
  for (const id of usedIds) {
    if (id < SPECIAL_SERIES_FROM && id > max) max = id;
  }
  const page = Math.floor(max / 10_000);
  const rank = max % 10_000;
  return rank < OMNIS_SLOTS_PER_PAGE
    ? page * 10_000 + rank + 1
    : (page + 1) * 10_000 + 1;
}

// ─── SVG ────────────────────────────────────────────────────────────────────

/**
 * Remplace les couleurs sémantiques d'un SVG du paquet par une couleur
 * concrète : `currentColor` → `--icon-neutral-bold`, `var(--x)` → valeur de `--x`.
 * `resolve` renvoie la valeur d'un token (thème clair) ou lève une erreur.
 */
export function bakeOmnisColors(
  svg: string,
  resolve: (token: string) => string,
): string {
  return svg
    .replace(/currentColor/g, resolve("--icon-neutral-bold"))
    .replace(/var\((--[a-z0-9-]+)\)/gi, (_, token: string) => resolve(token));
}

/** Centre la glyphe 24 px d'un SVG dans un canevas 32 px (Omnis ne connaît pas le 24). */
export function wrapSvgInto32(svg24: string): string {
  const root = /^[\s\S]*?<svg([^>]*)>/.exec(svg24);
  const viewBox = /viewBox="([^"]+)"/.exec(root?.[1] ?? "")?.[1] ?? "0 0 24 24";
  const inner = svg24
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "");
  // REASON: SVG imbriqué plutôt qu'un simple décalage, pour garder le viewBox de
  // l'icône (License garde celui de Material, 0 -960 960 960).
  return `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><svg x="4" y="4" width="24" height="24" viewBox="${viewBox}">${inner}</svg></svg>`;
}

// ─── Format notation Omnis ──────────────────────────────────────────────────

function toHex(bytes: Uint8Array): string {
  let hex = "";
  for (const byte of bytes) hex += byte.toString(16).padStart(2, "0");
  return hex;
}

function utf8ToBase64(text: string): string {
  let binary = "";
  for (const byte of new TextEncoder().encode(text)) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

/** Octets du script (Latin-1, compatible Windows-1252 pour ces caractères). */
export function omnisScriptBytes(script: string): Uint8Array {
  const bytes = new Uint8Array(script.length);
  for (let i = 0; i < script.length; i++) {
    const code = script.charCodeAt(i);
    if (code > 0xff)
      throw new Error(`Caractère hors Latin-1 dans le script : ${script[i]}`);
    bytes[i] = code;
  }
  return bytes;
}

/** Titre de la fenêtre W_WORKING. */
function workingTitle(icons: readonly OmnisScriptIcon[]): string {
  return icons.length === 1
    ? `Ajout de l'icône ${icons[0]?.name} dans #ICONS`
    : `Ajout de ${icons.length} icônes dans #ICONS`;
}

/**
 * Bloc d'import d'une taille : message W_WORKING, réinitialise `bin`, empile
 * les paquets hex, importe. En cas d'erreur, ferme W_WORKING et s'arrête.
 */
function importBlock(
  omnisId: number,
  png: Uint8Array,
  size: 16 | 32,
  step: string,
): string[] {
  const target = omnisIconSlot(omnisId);
  const page = target ? `"${target.page}"` : '""';
  const slot = target ? target.slot : 0;
  const lines: string[] = [`Do working.$refresh("${step}")`];
  for (let offset = 0; offset < png.length; offset += BYTES_PER_CHUNK) {
    const hex = toHex(png.subarray(offset, offset + BYTES_PER_CHUNK));
    lines.push(
      offset === 0
        ? `Calculate bin as binfromhex("${hex}")`
        : `Calculate bin as bytecon(bin,binfromhex("${hex}"))`,
    );
  }
  lines.push(
    `Do oIcons.$import_icon(${page},${slot},${omnisId},bin,${size}) Returns err`,
    "If len(err)",
    "Do working.$close()",
    "Send to trace log {[err]}",
    "OK message Import des icônes interrompu {[err]}",
    "Quit method",
    "End If",
  );
  return lines;
}

// Gabarit HTML exact de W_SCRIPT (fonction `entete` de la skill), lignes CRLF.
const HTML_STYLE_CLASSES = [
  "Normal",
  "Normal_table",
  "Header_&amp;_Footer",
  "Header_&amp;_Footer_table",
];
const HTML_TEMPLATE = [
  "<html>",
  '<head><meta http-equiv="Content-Type" content="text/html;charset=UTF-8">',
  '<style type="text/css" media="all">',
  "a:link {",
  "color:#0000FF;",
  "font-style:normal;",
  "font-weight:normal;",
  "text-decoration:underline;",
  "}",
  "<!--",
  ...HTML_STYLE_CLASSES.map(
    (c) =>
      `\t.${c}\t{text-align:left;margin-top:0;padding-top:0pt;margin-bottom:0;padding-bottom:0pt;font-family:Tahoma;font-size:10pt;font-style:normal;font-weight:normal;text-decoration:none;vertical-align:top;vertical-align:top;color:#000000;text-decoration:none;}`,
  ),
  "-->",
  "</style>",
  "</head>",
  '<body leftmargin="0" topmargin="0" rightmargin="0" bottommargin="0" marginheight="0" marginwidth="0" bgcolor="#FFFFFF">',
  '<p class="Normal" style="margin-top:0.000000cm;margin-bottom:0.000000cm;">',
  "{description}",
  "</p>",
  "</body>",
  "</html>",
  "",
].join("\r\n");

/** Description par défaut : liste des icônes importées et de leurs ID. */
export function defaultOmnisScriptDescription(
  icons: readonly Pick<OmnisScriptIcon, "name" | "omnisId">[],
): string {
  const list = icons.map((i) => `${i.name} (ID ${i.omnisId})`).join(", ");
  return `Ajout dans #ICONS de ${list} : 16 px duotone (spacing none) et 32 px duotone (spacing default).`;
}

/**
 * Nom de fichier conventionnel du script : noms et ID jusqu'à 3 icônes, sinon
 * nombre d'icônes et plage d'ID (un nom trop long est refusé par le système).
 */
export function omnisScriptFileName(
  icons: readonly Pick<OmnisScriptIcon, "name" | "omnisId">[],
): string {
  if (icons.length <= 3) {
    return `ajout_icon_${icons.map((i) => `${i.name}_${i.omnisId}`).join("_")}.txt`;
  }
  const ids = icons.map((i) => i.omnisId);
  return `ajout_${icons.length}_icones_${Math.min(...ids)}_${Math.max(...ids)}.txt`;
}

/**
 * Script Omnis complet qui importe une ou plusieurs icônes dans `#ICONS`.
 * Le texte rendu est en Latin-1 (accents des messages W_WORKING) : l'écrire octet
 * par octet (`omnisScriptBytes`), jamais en UTF-8, sans BOM.
 */
export function buildOmnisImportScript(
  icons: readonly OmnisScriptIcon[],
  description: string = defaultOmnisScriptDescription(icons),
): string {
  if (icons.length === 0) throw new Error("Aucune icône à importer");
  const ids = new Set<number>();
  for (const icon of icons) {
    if (!Number.isInteger(icon.omnisId) || icon.omnisId <= 0) {
      throw new Error(`ID Omnis invalide pour ${icon.name} : ${icon.omnisId}`);
    }
    if (ids.has(icon.omnisId)) {
      throw new Error(`ID Omnis ${icon.omnisId} attribué deux fois`);
    }
    ids.add(icon.omnisId);
  }

  const html = HTML_TEMPLATE.replace("{description}", description);
  return [
    `;<#>${PIN_CODE}</#>${utf8ToBase64(html)}`,
    ";<replace><C_SCRIPTS/executed>",
    "Do $classes.C_SCRIPTS.$methods.executed.$lvardefs.$sendall($classes.C_SCRIPTS.$methods.executed.$lvardefs.$remove($sendallref))",
    'Do $classes.C_SCRIPTS.$methods.//executed//.$lvardefs.$add("oIcons",37,"oIcons",0,0) Returns reference',
    'Do $classes.C_SCRIPTS.$methods.//executed//.$lvardefs.$add("bin",28,0,100000000,0) Returns reference',
    'Do $classes.C_SCRIPTS.$methods.//executed//.$lvardefs.$add("err",21,0,100000000,0) Returns reference',
    'Do $classes.C_SCRIPTS.$methods.//executed//.$lvardefs.$add("working",33,0,0,0) Returns reference',
    ";</replace>",
    ";<do>executed</do>",
    ";<replace><C_SCRIPTS/executed>",
    ";  oIcons anterieur a oicons_page_slot_154 : signature (id,bin,taille), import impossible",
    'Do $classes.oIcons.$methods.//$import_icon//.$lvardefs.$findname("pPage") Returns reference',
    "If isnull(reference)",
    "Send to trace log {Import #ICONS annule : oIcons.$import_icon sans pPage, jouer oicons_page_slot_154 avant ce script}",
    "OK message Import des icônes annulé {Jouer d'abord le script oicons_page_slot_154 (oIcons page et slot), puis relancer celui-ci.}",
    "Quit method",
    "End If",
    // REASON: chaque import ouvre et ferme le fichier d'icônes (et peut créer une
    // page) : W_WORKING dit à l'utilisateur ce qui se passe pendant ce temps.
    `Do $windows.W_WORKING.$open('*',kWindowCenter,"${workingTitle(icons)}","Veuillez patienter...",${icons.length * 2})`,
    "Do $windows.W_WORKING.$insts.$first().$reference() Returns working",
    ...icons.flatMap((icon, index) => {
      const step = `${icon.name} (ID ${icon.omnisId}), icône ${index + 1} sur ${icons.length}`;
      return [
        ...importBlock(
          icon.omnisId,
          icon.png16,
          16,
          `Import de ${step}, 16 px`,
        ),
        ...importBlock(
          icon.omnisId,
          icon.png32,
          32,
          `Import de ${step}, 32 px`,
        ),
      ];
    }),
    "Do working.$close()",
    ";</replace>",
    ";<do>executed</do>",
    "",
    "",
  ].join(CR);
}
