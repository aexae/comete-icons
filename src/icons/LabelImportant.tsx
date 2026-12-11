import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M4 20q-.824 0-1.412-.587A1.93 1.93 0 0 1 2 18V6q0-.824.587-1.412A1.93 1.93 0 0 1 4 4h11a1.99 1.99 0 0 1 1.6.8L22 12l-5.4 7.2q-.275.375-.7.588A2 2 0 0 1 15 20zm0-2h11l4.5-6L15 6H4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M1.6 14.4a1.54 1.54 0 0 1-1.13-.47A1.54 1.54 0 0 1 0 12.8V3.2q0-.66.47-1.13A1.54 1.54 0 0 1 1.6 1.6h8.8a1.59 1.59 0 0 1 1.28.64L16 8l-4.32 5.76q-.22.3-.56.47a1.6 1.6 0 0 1-.72.17zm0-1.6h8.8L14 8l-3.6-4.8H1.6z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M4 20q-.824 0-1.412-.587A1.93 1.93 0 0 1 2 18V6q0-.824.587-1.412A1.93 1.93 0 0 1 4 4h11a1.99 1.99 0 0 1 1.6.8L22 12l-5.4 7.2q-.275.375-.7.588A2 2 0 0 1 15 20z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M1.6 14.4a1.54 1.54 0 0 1-1.13-.47A1.54 1.54 0 0 1 0 12.8V3.2q0-.66.47-1.13A1.54 1.54 0 0 1 1.6 1.6h8.8a1.59 1.59 0 0 1 1.28.64L16 8l-4.32 5.76q-.22.3-.56.47a1.6 1.6 0 0 1-.72.17z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-information)" d="M4 20q-.824 0-1.412-.587A1.93 1.93 0 0 1 2 18V6q0-.824.587-1.412A1.93 1.93 0 0 1 4 4h11a1.99 1.99 0 0 1 1.6.8L22 12l-5.4 7.2q-.275.375-.7.588A2 2 0 0 1 15 20zm0-2h11l4.5-6L15 6H4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-information)" d="M1.6 14.4a1.54 1.54 0 0 1-1.13-.47A1.54 1.54 0 0 1 0 12.8V3.2q0-.66.47-1.13A1.54 1.54 0 0 1 1.6 1.6h8.8a1.59 1.59 0 0 1 1.28.64L16 8l-4.32 5.76q-.22.3-.56.47a1.6 1.6 0 0 1-.72.17zm0-1.6h8.8L14 8l-3.6-4.8H1.6z"/></> }
    }
};

export function LabelImportant({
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

LabelImportant.displayName = "LabelImportant";
