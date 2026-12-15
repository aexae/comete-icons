import { describe, expect, it } from "vitest";
import {
  bakeOmnisColors,
  buildOmnisImportScript,
  nextFreeOmnisId,
  omnisIconSlot,
  omnisScriptBytes,
  omnisScriptFileName,
  wrapSvgInto32,
} from "./omnis-script";

const icon = (name: string, omnisId: number, size = 3) => ({
  name,
  omnisId,
  png16: new Uint8Array(size).fill(1),
  png32: new Uint8Array(size).fill(2),
});

describe("nextFreeOmnisId", () => {
  it("should return the rank after the highest ID of the last page", () => {
    expect(nextFreeOmnisId([170020, 180011, 180012, 99991507])).toBe(180013);
  });

  it("should open the next page when the last page is full", () => {
    expect(nextFreeOmnisId([180020])).toBe(190001);
  });

  it("should follow the package dictionary by default", () => {
    expect(nextFreeOmnisId()).toBeGreaterThan(180012);
  });
});

describe("buildOmnisImportScript", () => {
  it("should start with the Comète header and separate lines with CR only", () => {
    const script = buildOmnisImportScript([icon("Check", 180013)]);
    expect(script.startsWith(";<#>6829</#>")).toBe(true);
    expect(script).not.toContain("\n");
    const lines = script.split("\r");
    expect(lines).toContain('Calculate bin as binfromhex("010101")');
    expect(lines).toContain(
      'Do oIcons.$import_icon("picts 18",13,180013,bin,16) Returns err',
    );
    expect(lines).toContain(
      'Do oIcons.$import_icon("picts 18",13,180013,bin,32) Returns err',
    );
  });

  it("should encode the description as UTF-8 base64 HTML", () => {
    const script = buildOmnisImportScript([icon("Check", 1)], "Icône éé");
    const base64 = (script.split("\r")[0] ?? "").slice(";<#>6829</#>".length);
    const html = new TextDecoder().decode(
      Uint8Array.from(atob(base64), (c) => c.charCodeAt(0)),
    );
    expect(html).toContain("Icône éé");
  });

  it("should split binaries into 5000-byte chunks", () => {
    const script = buildOmnisImportScript([icon("Check", 1, 12_000)]);
    expect(script.match(/bytecon\(bin,/g)).toHaveLength(4);
  });

  it("should import every icon of the batch", () => {
    const script = buildOmnisImportScript([icon("A", 1), icon("B", 2)]);
    expect(script.match(/\$import_icon\(/g)).toHaveLength(4);
    expect(omnisScriptFileName([icon("A", 1), icon("B", 2)])).toBe(
      "ajout_icon_A_1_B_2.txt",
    );
    expect(
      omnisScriptFileName([
        icon("A", 5),
        icon("B", 2),
        icon("C", 9),
        icon("D", 3),
      ]),
    ).toBe("ajout_4_icones_2_9.txt");
  });

  it("should throw when an ID is duplicated or invalid", () => {
    expect(() => buildOmnisImportScript([icon("A", 1), icon("B", 1)])).toThrow(
      /deux fois/,
    );
    expect(() => buildOmnisImportScript([icon("A", 0)])).toThrow(/invalide/);
    expect(() => buildOmnisImportScript([])).toThrow();
  });

  it("should stay Latin-1 so it can be written as Windows-1252", () => {
    const script = buildOmnisImportScript([icon("Check", 1)], "Icône");
    expect([...script].every((c) => c.charCodeAt(0) < 256)).toBe(true);
    expect(omnisScriptBytes(script)).toHaveLength(script.length);
  });
});

describe("omnisIconSlot", () => {
  it("should map a recent ID to its picts page and slot", () => {
    expect(omnisIconSlot(180013)).toEqual({ page: "picts 18", slot: 13 });
    expect(omnisIconSlot(130020)).toEqual({ page: "picts 13", slot: 20 });
  });

  it("should not impose a page for IDs outside the rule", () => {
    for (const id of [
      99990101, 7001, 11020, 14002, 70015, 140001, 180021, 180000,
    ]) {
      expect(omnisIconSlot(id)).toBeUndefined();
    }
  });
});

describe("buildOmnisImportScript guards", () => {
  it("should stop when oIcons has the old signature", () => {
    const script = buildOmnisImportScript([icon("Check", 180013)]);
    expect(script).toContain('$lvardefs.$findname("pPage") Returns reference');
    expect(script.indexOf("If isnull(reference)")).toBeLessThan(
      script.indexOf("$import_icon("),
    );
  });

  it("should stop at the first import error", () => {
    const lines = buildOmnisImportScript([icon("Check", 7001)]).split("\r");
    const i = lines.indexOf(
      'Do oIcons.$import_icon("",0,7001,bin,16) Returns err',
    );
    expect(lines.slice(i + 1, i + 7)).toEqual([
      "If len(err)",
      "Do working.$close()",
      "Send to trace log {[err]}",
      "OK message Import des icônes interrompu {[err]}",
      "Quit method",
      "End If",
    ]);
  });
});

describe("bakeOmnisColors and wrapSvgInto32", () => {
  it("should replace currentColor and var() with resolved colors", () => {
    const svg = '<path fill="currentColor"/><path fill="var(--icon-success)"/>';
    const baked = bakeOmnisColors(svg, (t) =>
      t === "--icon-neutral-bold" ? "#111111" : "#222222",
    );
    expect(baked).toBe('<path fill="#111111"/><path fill="#222222"/>');
  });

  it("should center a 24 px glyph in a 32 px canvas, keeping its viewBox", () => {
    const wrapped = wrapSvgInto32(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M0 0"/></svg>',
    );
    expect(wrapped).toContain('viewBox="0 0 32 32"');
    expect(wrapped).toContain(
      '<svg x="4" y="4" width="24" height="24" viewBox="0 -960 960 960"><path d="M0 0"/></svg>',
    );
  });

  it("should wrap the imports in W_WORKING with one message per step", () => {
    const script = buildOmnisImportScript([
      icon("DominoMask", 180012),
      icon("ComedyMask", 180013),
    ]);
    const lines = script.split("\r");
    const open = lines.findIndex((l) =>
      l.startsWith("Do $windows.W_WORKING.$open("),
    );
    expect(lines[open]).toBe(
      `Do $windows.W_WORKING.$open('*',kWindowCenter,"Ajout de 2 icônes dans #ICONS","Veuillez patienter...",4)`,
    );
    expect(open).toBeLessThan(
      lines.findIndex((l) => l.includes("$import_icon(")),
    );
    expect(lines.filter((l) => l.startsWith("Do working.$refresh("))).toEqual([
      'Do working.$refresh("Import de DominoMask (ID 180012), icône 1 sur 2, 16 px")',
      'Do working.$refresh("Import de DominoMask (ID 180012), icône 1 sur 2, 32 px")',
      'Do working.$refresh("Import de ComedyMask (ID 180013), icône 2 sur 2, 16 px")',
      'Do working.$refresh("Import de ComedyMask (ID 180013), icône 2 sur 2, 32 px")',
    ]);
    // Fermée avant chaque sortie sur erreur, et à la fin.
    const quits = lines.flatMap((l, i) =>
      l === "Quit method" && i > open ? [i] : [],
    );
    for (const q of quits)
      expect(lines.slice(q - 3, q)).toContain("Do working.$close()");
    const end = lines.lastIndexOf(";</replace>");
    expect(lines[end - 1]).toBe("Do working.$close()");
  });

  it("should name a single icon in the W_WORKING title", () => {
    expect(buildOmnisImportScript([icon("Service", 180011)])).toContain(
      '"Ajout de l\'icône Service dans #ICONS","Veuillez patienter...",2)',
    );
  });
});
