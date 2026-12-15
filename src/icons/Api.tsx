import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11.667 13.864 9.47 11.667l2.197-2.197 2.197 2.197zM9.735 7.629 7.72 5.614l3.947-3.947 3.947 3.947-2.015 2.015-1.932-1.932zm-4.121 7.985-3.947-3.947L5.614 7.72l2.015 2.015-1.932 1.932 1.932 1.932zm12.106 0-2.015-2.015 1.932-1.932-1.932-1.932L17.72 7.72l3.947 3.947zm-6.053 6.053L7.72 17.72l2.015-2.015 1.932 1.932 1.932-1.932 2.015 2.015z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 9.758 6.242 8 8 6.242 9.758 8zM6.454 4.77 4.843 3.157 8 0l3.157 3.157-1.61 1.613L8 3.223zm-3.296 6.387L0 8l3.157-3.157 1.613 1.61L3.223 8 4.77 9.546zm9.685 0-1.612-1.61L12.775 8 11.23 6.454l1.613-1.611L16 8zM8 16l-3.157-3.157 1.611-1.612L8 12.775l1.546-1.545 1.611 1.613z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11.667 13.864 9.47 11.667l2.197-2.197 2.197 2.197zM9.735 7.629 7.72 5.614l3.947-3.947 3.947 3.947-2.015 2.015-1.932-1.932zm-4.121 7.985-3.947-3.947L5.614 7.72l2.015 2.015-1.932 1.932 1.932 1.932zm12.106 0-2.015-2.015 1.932-1.932-1.932-1.932L17.72 7.72l3.947 3.947zm-6.053 6.053L7.72 17.72l2.015-2.015 1.932 1.932 1.932-1.932 2.015 2.015z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 9.758 6.242 8 8 6.242 9.758 8zM6.454 4.77 4.843 3.157 8 0l3.157 3.157-1.61 1.613L8 3.223zm-3.296 6.387L0 8l3.157-3.157 1.613 1.61L3.223 8 4.77 9.546zm9.685 0-1.612-1.61L12.775 8 11.23 6.454l1.613-1.611L16 8zM8 16l-3.157-3.157 1.611-1.612L8 12.775l1.546-1.545 1.611 1.613z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="m7.72 5.614 2.015 2.015 1.932-1.932 1.932 1.932 2.015-2.015-3.947-3.947zm-6.053 6.053 3.947 3.947 2.015-2.015-1.932-1.932 1.932-1.932L5.614 7.72zm14.038 1.932 2.015 2.015 3.947-3.947L17.72 7.72l-2.015 2.015 1.932 1.932zm-7.985 4.12 3.947 3.948 3.947-3.947-2.015-2.015-1.932 1.932-1.932-1.932z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M11.667 13.864 9.47 11.667l2.197-2.197 2.197 2.197z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="m4.843 3.157 1.61 1.613L8 3.223 9.546 4.77l1.611-1.613L8 0zM0 8l3.157 3.157 1.613-1.61L3.223 8 4.77 6.454 3.157 4.843zm11.23 1.546 1.612 1.611L16 8l-3.157-3.157-1.612 1.611L12.775 8zm-6.388 3.296L8 16l3.157-3.157-1.611-1.612L8 12.775 6.454 11.23z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M8 9.758 6.242 8 8 6.242 9.758 8z"/></> }
    }
};

export function Api({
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

Api.displayName = "Api";
