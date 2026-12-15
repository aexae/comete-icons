import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m7.442 11.161 7.344-7.356a1.186 1.186 0 1 1 1.677 1.678L9.95 12.009l6.558 6.512A1.186 1.186 0 0 1 14.83 20.2l-7.388-7.342a1.2 1.2 0 0 1 0-1.694z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M3.758 7.213 10.635.325a1.11 1.11 0 1 1 1.57 1.57L6.107 8.008l6.141 6.098a1.11 1.11 0 0 1-1.572 1.57L3.758 8.8a1.12 1.12 0 0 1 0-1.588" clipRule="evenodd"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m7.442 11.161 7.344-7.356a1.186 1.186 0 1 1 1.677 1.678L9.95 12.009l6.558 6.512A1.186 1.186 0 0 1 14.83 20.2l-7.388-7.342a1.2 1.2 0 0 1 0-1.694z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M3.758 7.213 10.635.325a1.11 1.11 0 1 1 1.57 1.57L6.107 8.008l6.141 6.098a1.11 1.11 0 0 1-1.572 1.57L3.758 8.8a1.12 1.12 0 0 1 0-1.588" clipRule="evenodd"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="m7.442 11.161 7.344-7.356a1.186 1.186 0 1 1 1.677 1.678L9.95 12.009l6.558 6.512A1.186 1.186 0 0 1 14.83 20.2l-7.388-7.342a1.2 1.2 0 0 1 0-1.694z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="var(--icon-information)" fillRule="evenodd" d="M3.758 7.213 10.635.325a1.11 1.11 0 1 1 1.57 1.57L6.107 8.008l6.141 6.098a1.11 1.11 0 0 1-1.572 1.57L3.758 8.8a1.12 1.12 0 0 1 0-1.588" clipRule="evenodd"/></> }
    }
};

export function ArrowBackwardIosNew({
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

ArrowBackwardIosNew.displayName = "ArrowBackwardIosNew";
