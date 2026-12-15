import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m12.65 11.3 4.593-4.593a.99.99 0 1 1 1.4 1.4l-3.9 3.9 3.9 3.9a.99.99 0 0 1-1.4 1.4l-4.593-4.592a1 1 0 0 1 0-1.414M5.515 11.3l4.593-4.593a.99.99 0 1 1 1.4 1.4l-3.9 3.9 3.9 3.9a.99.99 0 0 1-1.4 1.4l-4.593-4.592a1 1 0 0 1 0-1.414" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="m8.668 7.177 5.36-5.36a1.155 1.155 0 1 1 1.634 1.632L11.111 8l4.55 4.55a1.156 1.156 0 0 1-1.633 1.634l-5.36-5.355a1.17 1.17 0 0 1 0-1.65M.343 7.176l5.359-5.36a1.155 1.155 0 1 1 1.634 1.632L2.786 8l4.55 4.55a1.155 1.155 0 0 1-1.634 1.634L.342 8.829a1.17 1.17 0 0 1 0-1.65" clipRule="evenodd"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m12.65 11.3 4.593-4.593a.99.99 0 1 1 1.4 1.4l-3.9 3.9 3.9 3.9a.99.99 0 0 1-1.4 1.4l-4.593-4.592a1 1 0 0 1 0-1.414M5.515 11.3l4.593-4.593a.99.99 0 1 1 1.4 1.4l-3.9 3.9 3.9 3.9a.99.99 0 0 1-1.4 1.4l-4.593-4.592a1 1 0 0 1 0-1.414" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="m8.668 7.177 5.36-5.36a1.155 1.155 0 1 1 1.634 1.632L11.111 8l4.55 4.55a1.156 1.156 0 0 1-1.633 1.634l-5.36-5.355a1.17 1.17 0 0 1 0-1.65M.343 7.176l5.359-5.36a1.155 1.155 0 1 1 1.634 1.632L2.786 8l4.55 4.55a1.155 1.155 0 0 1-1.634 1.634L.342 8.829a1.17 1.17 0 0 1 0-1.65" clipRule="evenodd"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m12.65 11.3 4.593-4.593a.99.99 0 1 1 1.4 1.4l-3.9 3.9 3.9 3.9a.99.99 0 0 1-1.4 1.4l-4.593-4.592a1 1 0 0 1 0-1.414M5.515 11.3l4.593-4.593a.99.99 0 1 1 1.4 1.4l-3.9 3.9 3.9 3.9a.99.99 0 0 1-1.4 1.4l-4.593-4.592a1 1 0 0 1 0-1.414" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m8.668 7.177 5.36-5.36a1.155 1.155 0 1 1 1.634 1.632L11.111 8l4.55 4.55a1.156 1.156 0 0 1-1.633 1.634l-5.36-5.355a1.17 1.17 0 0 1 0-1.65M.343 7.176l5.359-5.36a1.155 1.155 0 1 1 1.634 1.632L2.786 8l4.55 4.55a1.155 1.155 0 0 1-1.634 1.634L.342 8.829a1.17 1.17 0 0 1 0-1.65" clipRule="evenodd"/></> }
    }
};

export function KeyboardDoubleArrowLeft({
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

KeyboardDoubleArrowLeft.displayName = "KeyboardDoubleArrowLeft";
