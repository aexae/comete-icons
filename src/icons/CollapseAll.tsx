import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7.4 22 6 20.6l6-6 6 6-1.4 1.4-4.6-4.6zM12 9.4l-6-6L7.4 2 12 6.6 16.6 2 18 3.4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4.32 16 3.2 14.88l4.8-4.8 4.8 4.8L11.68 16 8 12.32zM8 5.92l-4.8-4.8L4.32 0 8 3.68 11.68 0l1.12 1.12z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7.4 22 6 20.6l6-6 6 6-1.4 1.4-4.6-4.6zM12 9.4l-6-6L7.4 2 12 6.6 16.6 2 18 3.4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4.32 16 3.2 14.88l4.8-4.8 4.8 4.8L11.68 16 8 12.32zM8 5.92l-4.8-4.8L4.32 0 8 3.68 11.68 0l1.12 1.12z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7.4 22 6 20.6l6-6 6 6-1.4 1.4-4.6-4.6zM12 9.4l-6-6L7.4 2 12 6.6 16.6 2 18 3.4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4.32 16 3.2 14.88l4.8-4.8 4.8 4.8L11.68 16 8 12.32zM8 5.92l-4.8-4.8L4.32 0 8 3.68 11.68 0l1.12 1.12z"/></> }
    }
};

export function CollapseAll({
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

CollapseAll.displayName = "CollapseAll";
