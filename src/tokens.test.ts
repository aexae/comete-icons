import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Garde : chaque `var(--…)` du paquet (classes de couleur et dessins duotone)
 * existe dans le CSS de @aexae/comete-design-tokens et n'est pas déprécié.
 * Un token renommé côté tokens fait échouer ce test au lieu de rendre une
 * icône sans couleur (cas de `--icon-brand` et `--icon-comete` avant 0.12.0).
 */
// REASON: le paquet des tokens n'est pas lisible par le GITHUB_TOKEN de la CI de ce
// dépôt (403, accès Actions non accordé sur le paquet). On lit le checkout voisin,
// comme `pnpm sync-colors`, et la garde ne tourne qu'en local tant que l'accès
// n'est pas accordé (voir TODO).
const TOKENS_CSS = join(
  import.meta.dirname,
  "../../comete-design-tokens/build/css/comete-tokens.css",
);
// REASON: encore lu par le DS (InputContext), migration vers l'opacité suivie côté DS.
const ALLOWED_DEPRECATED = new Set(["--icon-disabled"]);

/** Tokens définis et dépréciés, lus à la demande (le fichier manque en CI). */
function readTokens(): { defined: Set<string>; deprecated: Set<string> } {
  const css = readFileSync(TOKENS_CSS, "utf-8");
  return {
    defined: new Set(Array.from(css.matchAll(/(--[\w-]+)\s*:/g), (m) => m[1])),
    deprecated: new Set(
      Array.from(
        css.matchAll(/(--[\w-]+)\s*:[^;]+;\s*\/\*\*\s*DEPRECATED/g),
        (m) => m[1],
      ),
    ),
  };
}

function sources(): { file: string; code: string }[] {
  const out = [
    {
      file: "styles/icons.css",
      code: readFileSync(
        join(import.meta.dirname, "styles/icons.css"),
        "utf-8",
      ),
    },
  ];
  const dir = join(import.meta.dirname, "icons");
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".tsx"))) {
    out.push({ file: `icons/${f}`, code: readFileSync(join(dir, f), "utf-8") });
  }
  return out;
}

describe.skipIf(!existsSync(TOKENS_CSS))("tokens référencés", () => {
  it("should only reference tokens defined by comete-design-tokens", () => {
    const { defined } = readTokens();
    const missing: string[] = [];
    for (const { file, code } of sources()) {
      for (const [, name] of code.matchAll(/var\((--[\w-]+)\)/g)) {
        if (!defined.has(name)) missing.push(`${file} → ${name}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("should not reference deprecated tokens", () => {
    const { deprecated } = readTokens();
    const offenders: string[] = [];
    for (const { file, code } of sources()) {
      for (const [, name] of code.matchAll(/var\((--[\w-]+)\)/g)) {
        if (deprecated.has(name) && !ALLOWED_DEPRECATED.has(name)) {
          offenders.push(`${file} → ${name}`);
        }
      }
    }
    expect(deprecated.size).toBeGreaterThan(0);
    expect(offenders).toEqual([]);
  });
});
