import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m11.512 12.7-4.593 4.593a.99.99 0 0 1-1.407.007.99.99 0 0 1 .007-1.407l3.9-3.9-3.9-3.9a.99.99 0 0 1 1.4-1.4l4.593 4.592a1 1 0 0 1 0 1.414m7.135.001-4.593 4.593a.99.99 0 0 1-1.083.223.99.99 0 0 1-.317-1.623l3.9-3.9-3.9-3.9a.99.99 0 0 1 1.4-1.4l4.593 4.592a1 1 0 0 1 0 1.414" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M7.34 8.814 1.987 14.17a1.153 1.153 0 1 1-1.63-1.631L4.9 7.992.357 3.447a1.154 1.154 0 0 1 1.63-1.634l5.355 5.353a1.166 1.166 0 0 1 0 1.648m8.317 0-5.354 5.356a1.154 1.154 0 1 1-1.633-1.63l4.547-4.547L8.674 3.45a1.155 1.155 0 0 1 1.63-1.638l5.355 5.353a1.166 1.166 0 0 1 0 1.649" clipRule="evenodd"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m11.512 12.7-4.593 4.593a.99.99 0 0 1-1.407.007.99.99 0 0 1 .007-1.407l3.9-3.9-3.9-3.9a.99.99 0 0 1 1.4-1.4l4.593 4.592a1 1 0 0 1 0 1.414m7.135.001-4.593 4.593a.99.99 0 0 1-1.083.223.99.99 0 0 1-.317-1.623l3.9-3.9-3.9-3.9a.99.99 0 0 1 1.4-1.4l4.593 4.592a1 1 0 0 1 0 1.414" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M7.34 8.814 1.987 14.17a1.153 1.153 0 1 1-1.63-1.631L4.9 7.992.357 3.447a1.154 1.154 0 0 1 1.63-1.634l5.355 5.353a1.166 1.166 0 0 1 0 1.648m8.317 0-5.354 5.356a1.154 1.154 0 1 1-1.633-1.63l4.547-4.547L8.674 3.45a1.155 1.155 0 0 1 1.63-1.638l5.355 5.353a1.166 1.166 0 0 1 0 1.649" clipRule="evenodd"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m11.512 12.7-4.593 4.593a.99.99 0 0 1-1.407.007.99.99 0 0 1 .007-1.407l3.9-3.9-3.9-3.9a.99.99 0 0 1 1.4-1.4l4.593 4.592a1 1 0 0 1 0 1.414m7.135.001-4.593 4.593a.99.99 0 0 1-1.083.223.99.99 0 0 1-.317-1.623l3.9-3.9-3.9-3.9a.99.99 0 0 1 1.4-1.4l4.593 4.592a1 1 0 0 1 0 1.414" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="M7.34 8.814 1.987 14.17a1.153 1.153 0 1 1-1.63-1.631L4.9 7.992.357 3.447a1.154 1.154 0 0 1 1.63-1.634l5.355 5.353a1.166 1.166 0 0 1 0 1.648m8.317 0-5.354 5.356a1.154 1.154 0 1 1-1.633-1.63l4.547-4.547L8.674 3.45a1.155 1.155 0 0 1 1.63-1.638l5.355 5.353a1.166 1.166 0 0 1 0 1.649" clipRule="evenodd"/></> }
    }
};

export function KeyboardDoubleArrowRight({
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

KeyboardDoubleArrowRight.displayName = "KeyboardDoubleArrowRight";
