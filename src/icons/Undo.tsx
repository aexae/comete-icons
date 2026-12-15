import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7 19v-2h7.1q1.576 0 2.737-1Q18 15 18 13.5T16.837 11 14.1 10H7.8l2.6 2.6L9 14 4 9l5-5 1.4 1.4L7.8 8h6.3q2.425 0 4.163 1.575Q20 11.15 20 13.5t-1.738 3.925Q16.526 19 14.1 19z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M3 15.5v-2h7.1q1.575 0 2.738-1Q14 11.5 14 10t-1.162-2.501a4.05 4.05 0 0 0-2.738-1H3.8l2.6 2.6L5 10.5l-5-5 5-5 1.4 1.4-2.6 2.6h6.3q2.426 0 4.163 1.575T16 10t-1.737 3.925T10.1 15.5z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7 19v-2h7.1q1.576 0 2.737-1Q18 15 18 13.5T16.837 11 14.1 10H7.8l2.6 2.6L9 14 4 9l5-5 1.4 1.4L7.8 8h6.3q2.425 0 4.163 1.575Q20 11.15 20 13.5t-1.738 3.925Q16.526 19 14.1 19z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M3 15.5v-2h7.1q1.575 0 2.738-1Q14 11.5 14 10t-1.162-2.501a4.05 4.05 0 0 0-2.738-1H3.8l2.6 2.6L5 10.5l-5-5 5-5 1.4 1.4-2.6 2.6h6.3q2.426 0 4.163 1.575T16 10t-1.737 3.925T10.1 15.5z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m7.8 8 2.6-2.6L9 4 4 9l5 5 1.4-1.4L7.8 10l-1-1z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M7 17v2h7.1q2.425 0 4.163-1.575Q20 15.85 20 13.5t-1.738-3.925Q16.526 8 14.1 8H7.8l-1 1 1 1h6.3q1.576 0 2.737 1Q18 12 18 13.5T16.837 16 14.1 17z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m3.8 4.499 2.6-2.6L5 .5l-5 5 5 5 1.4-1.4-2.6-2.6-1-1z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M3 13.5v2h7.1q2.426 0 4.163-1.575T16 10t-1.737-3.926T10.1 4.499H3.8l-1 1 1 1h6.3q1.575 0 2.738 1 1.162 1 1.162 2.5T12.838 12.5a4.05 4.05 0 0 1-2.738 1z"/></> }
    }
};

export function Undo({
  size = 24,
  spacing = "default",
  variant = "outlined",
  color = "default",
  className,
  ...props
}: IconProps) {
  const data = svgData[variant]?.[spacing] ?? svgData.outlined?.["default"];
  if (!data) return null;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={data.viewBox}
      fill="none"
      className={`${getIconClass(color)}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
      {...props}
    >
      {data.paths}
    </svg>
  );
}

Undo.displayName = "Undo";
