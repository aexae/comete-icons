import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 13v6H9v-4H5v-2zm4-8v4h4v2h-6V5z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M6.857 9.143V16H4.572v-4.572H0V9.143zM11.428 0v4.572H16v2.285H9.143V0z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 13v6H9v-4H5v-2zm4-8v4h4v2h-6V5z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M6.857 9.143V16H4.572v-4.572H0V9.143zM11.428 0v4.572H16v2.285H9.143V0z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 13v6H9v-4H5v-2zm4-8v4h4v2h-6V5z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M6.857 9.143V16H4.572v-4.572H0V9.143zM11.428 0v4.572H16v2.285H9.143V0z"/></> }
    }
};

export function CollapseContent({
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

CollapseContent.displayName = "CollapseContent";
