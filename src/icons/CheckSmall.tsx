import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m10 16.4-4-4L7.4 11l2.6 2.6L16.6 7 18 8.4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="m6 12.4-4-4L3.4 7 6 9.6 12.6 3 14 4.4z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m10 16.4-4-4L7.4 11l2.6 2.6L16.6 7 18 8.4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="m6 12.4-4-4L3.4 7 6 9.6 12.6 3 14 4.4z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-success)" d="m10 16.4-4-4L7.4 11l2.6 2.6L16.6 7 18 8.4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-success)" d="m6 12.4-4-4L3.4 7 6 9.6 12.6 3 14 4.4z"/></> }
    }
};

export function CheckSmall({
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

CheckSmall.displayName = "CheckSmall";
