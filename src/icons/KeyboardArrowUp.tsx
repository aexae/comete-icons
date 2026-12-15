import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m12.7 8.701 4.593 4.593a.99.99 0 0 1 .007 1.407.99.99 0 0 1-1.407-.007l-3.9-3.9-3.9 3.9a.99.99 0 0 1-1.4-1.4l4.592-4.593a1 1 0 0 1 1.414 0z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="m9.01 3.713 6.575 6.574a1.416 1.416 0 1 1-2.002 2.004L8 6.71l-5.58 5.58a1.417 1.417 0 0 1-2.006-2.002l6.572-6.574a1.43 1.43 0 0 1 2.024 0" clipRule="evenodd"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m12.7 8.701 4.593 4.593a.99.99 0 0 1 .007 1.407.99.99 0 0 1-1.407-.007l-3.9-3.9-3.9 3.9a.99.99 0 0 1-1.4-1.4l4.592-4.593a1 1 0 0 1 1.414 0z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="m9.01 3.713 6.575 6.574a1.416 1.416 0 1 1-2.002 2.004L8 6.71l-5.58 5.58a1.417 1.417 0 0 1-2.006-2.002l6.572-6.574a1.43 1.43 0 0 1 2.024 0" clipRule="evenodd"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m12.7 8.701 4.593 4.593a.99.99 0 0 1 .007 1.407.99.99 0 0 1-1.407-.007l-3.9-3.9-3.9 3.9a.99.99 0 0 1-1.4-1.4l4.592-4.593a1 1 0 0 1 1.414 0z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m9.01 3.713 6.575 6.574a1.416 1.416 0 1 1-2.002 2.004L8 6.71l-5.58 5.58a1.417 1.417 0 0 1-2.006-2.002l6.572-6.574a1.43 1.43 0 0 1 2.024 0" clipRule="evenodd"/></> }
    }
};

export function KeyboardArrowUp({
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

KeyboardArrowUp.displayName = "KeyboardArrowUp";
