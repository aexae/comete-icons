/**
 * generate-omnis-script — génère le script d'import Omnis d'une ou plusieurs
 * icônes dans #ICONS.
 *
 * Le format (en-tête `;<#>6829</#>`, blocs `C_SCRIPTS/executed`, PNG en hex par
 * paquets de 5000 octets, `oIcons.$import_icon(id,bin,taille)`) est dans
 * `src/omnis-script.ts`, partagé avec l'Icon Explorer du Storybook. Ce script
 * fournit les PNG : 16 px outlined spacing none et 32 px duotone (glyphe 24 px
 * centrée), couleurs résolues depuis le CSS compilé de comete-design-tokens
 * (thème clair), rasterisés par resvg.
 *
 * Les SVG sont rendus depuis les composants `src/icons` (scripts/component-svg.ts),
 * pas depuis le cache svg/ qui n'est pas versionné.
 *
 * L'ID Omnis n'est jamais deviné : il est fourni (--omnis-id) et vient du
 * fichier data/omnis-icons.csv. `--next-id`
 * affiche le prochain ID libre d'après data/omnis-icons.csv.
 *
 * Usage :
 *   pnpm omnis:script --only Service --omnis-id 180011
 *   pnpm omnis:script --only DominoMask,ComedyMask --omnis-id 180011,180012
 *   pnpm omnis:script --only Service --omnis-id 180011 --description "..." --out-dir /chemin
 *   pnpm omnis:script --next-id
 *
 * Destination par défaut : $OMNIS_SCRIPTS_DIR, sinon le dossier « scripts by claude ».
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import {
  bakeOmnisColors,
  buildOmnisImportScript,
  defaultOmnisScriptDescription,
  nextFreeOmnisId,
  type OmnisScriptIcon,
  omnisScriptBytes,
  omnisScriptFileName,
  wrapSvgInto32,
} from "../src/omnis-script";
import { componentSvg } from "./component-svg";

const ROOT = resolve(import.meta.dirname, "..");
const CSV_PATH = join(ROOT, "data", "omnis-icons.csv");

// Même source que sync-icon-colors.ts : le CSS compilé du dépôt voisin.
const TOKENS_CSS_PATH = resolve(
  import.meta.dirname,
  "../../comete-design-tokens/build/css/comete-tokens.css",
);

// Destination des scripts produits (surchargée par --out-dir ou $OMNIS_SCRIPTS_DIR).
const DEFAULT_OUT_DIR =
  process.env.OMNIS_SCRIPTS_DIR ??
  "/Users/nax/Documents/Axel/Professionnel/01 Comète (CDI)/_fichiers_claude/scripts by claude";

// ─── Arguments ──────────────────────────────────────────────────────────────

interface Args {
  names: string[];
  omnisIds: number[];
  outDir: string;
  description?: string;
}

function fail(message: string): never {
  console.error(`❌ ${message}`);
  process.exit(1);
}

function parseArgs(argv: string[]): Args {
  let names: string | undefined;
  let omnisIds: string | undefined;
  let outDir = DEFAULT_OUT_DIR;
  let description: string | undefined;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--next-id") {
      console.log(nextFreeOmnisId());
      process.exit(0);
    } else if (arg === "--only" || arg === "--name") names = argv[++i];
    else if (arg?.startsWith("--only=")) names = arg.slice("--only=".length);
    else if (arg === "--omnis-id") omnisIds = argv[++i];
    else if (arg?.startsWith("--omnis-id="))
      omnisIds = arg.slice("--omnis-id=".length);
    else if (arg === "--out-dir") outDir = argv[++i] ?? outDir;
    else if (arg?.startsWith("--out-dir="))
      outDir = arg.slice("--out-dir=".length);
    else if (arg === "--description") description = argv[++i];
    else if (arg?.startsWith("--description="))
      description = arg.slice("--description=".length);
  }

  if (!names) fail("--only <Nom>[,<Nom>] est requis (noms en PascalCase)");
  if (!omnisIds)
    fail(
      "--omnis-id <id>[,<id>] est requis (ID de data/omnis-icons.csv ou --next-id, jamais devinés)",
    );
  const nameList = names.split(",").map((n) => n.trim());
  const idList = omnisIds.split(",").map((id) => id.trim());
  if (nameList.length !== idList.length)
    fail(
      `autant d'ID que de noms : ${nameList.length} nom(s), ${idList.length} ID`,
    );
  for (const id of idList)
    if (!/^\d+$/.test(id)) fail(`--omnis-id doit être un entier, reçu : ${id}`);

  return {
    names: nameList,
    omnisIds: idList.map(Number),
    outDir,
    description,
  };
}

// ─── Couleurs et rasterisation ──────────────────────────────────────────────

/** Valeur hex (thème clair = 1re occurrence) d'un token dans le CSS compilé. */
function resolveToken(css: string, token: string): string {
  const match = css.match(
    new RegExp(
      `${token.replace(/-/g, "\\-")}\\s*:\\s*(#[0-9a-fA-F]{3,8})\\s*;`,
    ),
  );
  if (!match?.[1]) {
    fail(
      `token ${token} introuvable (ou non hex) dans ${TOKENS_CSS_PATH} — ne jamais deviner une couleur`,
    );
  }
  return match[1];
}

/** Rasterise un SVG en PNG transparent à la taille exacte demandée (px). */
function rasterize(svg: string, px: number): Uint8Array {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: px },
    background: "rgba(0,0,0,0)",
  });
  return resvg.render().asPng();
}

// ─── Cohérence avec data/omnis-icons.csv ────────────────────────────────────────────

/** Avertit si le couple (id, nom) diverge de l'instantané data/omnis-icons.csv. */
function checkCsvConsistency(name: string, omnisId: number): void {
  if (!existsSync(CSV_PATH)) return;
  const rows = readFileSync(CSV_PATH, "utf-8")
    .split(/\r?\n/)
    .slice(1)
    .filter(Boolean)
    .map((line) => {
      const [id, iconName] = line.split(";");
      return { id: Number(id), name: (iconName ?? "").trim() };
    });

  const byId = rows.find((r) => r.id === omnisId);
  const byName = rows.find((r) => r.name === name);

  if (byId && byId.name !== name) {
    console.warn(
      `⚠️  data/omnis-icons.csv mappe déjà l'ID ${omnisId} à « ${byId.name} », pas « ${name} ».`,
    );
  }
  if (byName && byName.id !== omnisId) {
    console.warn(
      `⚠️  data/omnis-icons.csv mappe déjà « ${name} » à l'ID ${byName.id}, pas ${omnisId}.`,
    );
  }
  if (!byId && !byName) {
    console.warn(
      `⚠️  (${omnisId} → ${name}) absent de data/omnis-icons.csv. Ajouter la ligne au CSV puis « pnpm sync-omnis » pour que getIconByOmnisId le résolve.`,
    );
  }
}

// ─── Programme ────────────────────────────────────────────────────────────────

const { names, omnisIds, outDir, description } = parseArgs(
  process.argv.slice(2),
);

if (!existsSync(TOKENS_CSS_PATH)) {
  fail(
    `CSS tokens introuvable : ${TOKENS_CSS_PATH} — le dépôt comete-design-tokens doit être cloné en voisin et buildé`,
  );
}
const css = readFileSync(TOKENS_CSS_PATH, "utf-8");
const resolveColor = (token: string): string => resolveToken(css, token);

const icons: OmnisScriptIcon[] = names.map((name, index) => {
  const omnisId = omnisIds[index] as number;
  checkCsvConsistency(name, omnisId);
  // REASON: rendu depuis le composant (src/icons), source qui fait foi. Le cache
  // svg/ n'est pas versionné et manque des icônes ajoutées sur un autre poste.
  let outlined16: string;
  let duotone24: string;
  try {
    outlined16 = componentSvg(name, "outlined", "none");
    duotone24 = componentSvg(name, "duotone", "default");
  } catch (error) {
    fail((error as Error).message);
  }
  return {
    name,
    omnisId,
    png16: rasterize(bakeOmnisColors(outlined16, resolveColor), 16),
    png32: rasterize(
      wrapSvgInto32(bakeOmnisColors(duotone24, resolveColor)),
      32,
    ),
  };
});

const script = buildOmnisImportScript(
  icons,
  description ?? defaultOmnisScriptDescription(icons),
);

// REASON: un mkdir récursif a créé en silence une arborescence à côté du vrai
// dossier (14/12/2026). On ne crée que le dernier niveau, le parent doit exister.
if (!existsSync(dirname(outDir))) {
  fail(
    `Dossier parent introuvable : ${dirname(outDir)} (vérifier --out-dir ou $OMNIS_SCRIPTS_DIR)`,
  );
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, omnisScriptFileName(icons));
// Corps ASCII (commandes + hex + base64) : « latin1 » écrit un octet par unité,
// compatible Windows-1252. Pas de BOM : le chargeur exige `;<#>` en position 1.
writeFileSync(outPath, omnisScriptBytes(script));

console.log(`✅ Script Omnis généré : ${outPath}`);
for (const icon of icons) {
  console.log(
    `   ${icon.name} (${icon.omnisId}) • 16 px outlined : ${icon.png16.length} octets • 32 px duotone : ${icon.png32.length} octets`,
  );
}
