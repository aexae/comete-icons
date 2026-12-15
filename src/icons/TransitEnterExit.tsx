import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M6 18V8h3v4.75l6.8-6.8 2.2 2.2L11.15 15H16v3z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M.033 16V2.72h3.983V9.03L13.046 0l2.921 2.92-9.096 9.096h6.441V16z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M6 18V8h3v4.75l6.8-6.8 2.2 2.2L11.15 15H16v3z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M.033 16V2.72h3.983V9.03L13.046 0l2.921 2.92-9.096 9.096h6.441V16z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="M6 8v10h10v-3H9V8z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M15.8 5.95 9 12.75V15h2.15L18 8.15z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M.033 2.72V16h13.28v-3.984H4.015V2.721z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M13.045 0 4.016 9.029v2.987h2.855l9.096-9.096z"/></> }
    }
};

export function TransitEnterExit({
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

TransitEnterExit.displayName = "TransitEnterExit";
