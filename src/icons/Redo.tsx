import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M9.9 19q-2.425 0-4.163-1.575Q4 15.85 4 13.5t1.737-3.925T9.9 8h6.3l-2.6-2.6L15 4l5 5-5 5-1.4-1.4 2.6-2.6H9.9q-1.575 0-2.738 1Q6 12 6 13.5T7.162 16q1.164 1 2.738 1H17v2z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M5.9 15.5q-2.426 0-4.163-1.575T0 10t1.737-3.926T5.9 4.499h6.3l-2.6-2.6L11 .5l5 5-5 5-1.4-1.4 2.6-2.6H5.9q-1.575 0-2.738 1Q2 8.499 2 9.999T3.162 12.5a4.05 4.05 0 0 0 2.738 1H13v2z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M9.9 19q-2.425 0-4.163-1.575Q4 15.85 4 13.5t1.737-3.925T9.9 8h6.3l-2.6-2.6L15 4l5 5-5 5-1.4-1.4 2.6-2.6H9.9q-1.575 0-2.738 1Q6 12 6 13.5T7.162 16q1.164 1 2.738 1H17v2z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M5.9 15.5q-2.426 0-4.163-1.575T0 10t1.737-3.926T5.9 4.499h6.3l-2.6-2.6L11 .5l5 5-5 5-1.4-1.4 2.6-2.6H5.9q-1.575 0-2.738 1Q2 8.499 2 9.999T3.162 12.5a4.05 4.05 0 0 0 2.738 1H13v2z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-information)" d="M9.9 19q-2.425 0-4.163-1.575Q4 15.85 4 13.5t1.737-3.925T9.9 8h6.3l-2.6-2.6L15 4l5 5-5 5-1.4-1.4 2.6-2.6H9.9q-1.575 0-2.738 1Q6 12 6 13.5T7.162 16q1.164 1 2.738 1H17v2z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-information)" d="M5.9 15.5q-2.426 0-4.163-1.575T0 10t1.737-3.926T5.9 4.499h6.3l-2.6-2.6L11 .5l5 5-5 5-1.4-1.4 2.6-2.6H5.9q-1.575 0-2.738 1Q2 8.499 2 9.999T3.162 12.5a4.05 4.05 0 0 0 2.738 1H13v2z"/></> }
    }
};

export function Redo({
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

Redo.displayName = "Redo";
