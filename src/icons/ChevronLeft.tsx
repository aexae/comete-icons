import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m8.701 11.3 4.593-4.593a.99.99 0 1 1 1.4 1.4l-3.9 3.9 3.9 3.9a.99.99 0 0 1-1.4 1.4l-4.593-4.592a1 1 0 0 1 0-1.414" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M3.708 7.003 10.274.437a1.414 1.414 0 1 1 1.999 2L6.7 8.012l5.573 5.573a1.415 1.415 0 0 1-2 2.001l-6.565-6.56a1.43 1.43 0 0 1 0-2.02" clipRule="evenodd"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m8.701 11.3 4.593-4.593a.99.99 0 1 1 1.4 1.4l-3.9 3.9 3.9 3.9a.99.99 0 0 1-1.4 1.4l-4.593-4.592a1 1 0 0 1 0-1.414" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M3.708 7.003 10.274.437a1.414 1.414 0 1 1 1.999 2L6.7 8.012l5.573 5.573a1.415 1.415 0 0 1-2 2.001l-6.565-6.56a1.43 1.43 0 0 1 0-2.02" clipRule="evenodd"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m8.701 11.3 4.593-4.593a.99.99 0 1 1 1.4 1.4l-3.9 3.9 3.9 3.9a.99.99 0 0 1-1.4 1.4l-4.593-4.592a1 1 0 0 1 0-1.414" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="M3.708 7.003 10.274.437a1.414 1.414 0 1 1 1.999 2L6.7 8.012l5.573 5.573a1.415 1.415 0 0 1-2 2.001l-6.565-6.56a1.43 1.43 0 0 1 0-2.02" clipRule="evenodd"/></> }
    }
};

export function ChevronLeft({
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

ChevronLeft.displayName = "ChevronLeft";
