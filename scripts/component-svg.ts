/**
 * component-svg — SVG d'une icône du paquet, rendu depuis son composant React
 * (`src/icons/<Nom>.tsx`), sans react-dom.
 *
 * Le cache `svg/` n'est pas versionné et peut manquer d'icônes ajoutées sur un
 * autre poste. Les composants sont la source qui fait foi : on appelle la
 * fonction du composant (sans hook) et on sérialise l'arbre d'éléments obtenu.
 */

import { Fragment, isValidElement, type ReactNode } from "react";
import { iconRegistry } from "../src/registry";
import type { IconName, IconProps } from "../src/types";

// Attributs de présentation SVG écrits en camelCase par JSX, en kebab-case dans le
// SVG (fillRule → fill-rule). Les autres (viewBox, gradientUnits…) restent tels quels.
const KEBAB_ATTRIBUTE =
  /^(fill|stroke|clip|stop|font|text|dominant|alignment|color|flood|lighting|marker|shape|word|letter|baseline|enable|glyph|image|pointer|vector)[A-Z]/;

function attributeName(name: string): string {
  if (name === "className") return "class";
  return KEBAB_ATTRIBUTE.test(name)
    ? name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
    : name;
}

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function serialize(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean")
    return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(serialize).join("");
  if (!isValidElement(node)) return "";
  const { children, ...props } = node.props as Record<string, unknown> & {
    children?: ReactNode;
  };
  if (node.type === Fragment) return serialize(children);
  if (typeof node.type === "function") {
    return serialize((node.type as (p: unknown) => ReactNode)(node.props));
  }
  if (typeof node.type !== "string") {
    throw new Error(`Élément non pris en charge : ${String(node.type)}`);
  }
  const attributes = Object.entries(props)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => {
      if (k === "style" && typeof v === "object") {
        const css = Object.entries(v as Record<string, string | number>)
          .map(
            ([p, x]) =>
              `${p.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${x}`,
          )
          .join(";");
        return ` style="${escapeAttribute(css)}"`;
      }
      return ` ${attributeName(k)}="${escapeAttribute(String(v))}"`;
    })
    .join("");
  return `<${node.type}${attributes}>${serialize(children)}</${node.type}>`;
}

/** SVG d'une icône pour une variante et un spacing, couleurs en `currentColor` / `var()`. */
export function componentSvg(
  name: string,
  variant: IconProps["variant"],
  spacing: IconProps["spacing"],
): string {
  const Component = iconRegistry[name as IconName];
  if (!Component) throw new Error(`Icône inconnue du paquet : ${name}`);
  const svg = serialize(
    (Component as (p: IconProps) => ReactNode)({ variant, spacing }),
  );
  if (!svg.startsWith("<svg")) throw new Error(`Rendu SVG vide pour ${name}`);
  return svg;
}
