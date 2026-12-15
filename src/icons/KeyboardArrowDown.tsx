import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m11.3 14.699-4.593-4.593a.989.989 0 1 1 1.4-1.4l3.9 3.9 3.9-3.9a.99.99 0 0 1 1.4 1.4l-4.592 4.593a1 1 0 0 1-1.414 0" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M6.992 12.287.415 5.712a1.417 1.417 0 1 1 2.003-2.004L8 9.29l5.58-5.581a1.417 1.417 0 0 1 2.005 2.002l-6.567 6.575a1.43 1.43 0 0 1-2.025 0" clipRule="evenodd"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m11.3 14.699-4.593-4.593a.989.989 0 1 1 1.4-1.4l3.9 3.9 3.9-3.9a.99.99 0 0 1 1.4 1.4l-4.592 4.593a1 1 0 0 1-1.414 0" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M6.992 12.287.415 5.712a1.417 1.417 0 1 1 2.003-2.004L8 9.29l5.58-5.581a1.417 1.417 0 0 1 2.005 2.002l-6.567 6.575a1.43 1.43 0 0 1-2.025 0" clipRule="evenodd"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m11.3 14.699-4.593-4.593a.989.989 0 1 1 1.4-1.4l3.9 3.9 3.9-3.9a.99.99 0 0 1 1.4 1.4l-4.592 4.593a1 1 0 0 1-1.414 0" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="M6.992 12.287.415 5.712a1.417 1.417 0 1 1 2.003-2.004L8 9.29l5.58-5.581a1.417 1.417 0 0 1 2.005 2.002l-6.567 6.575a1.43 1.43 0 0 1-2.025 0" clipRule="evenodd"/></> }
    }
};

export function KeyboardArrowDown({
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

KeyboardArrowDown.displayName = "KeyboardArrowDown";
