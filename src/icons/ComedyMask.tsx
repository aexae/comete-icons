import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 17q1.65 0 2.825-1.175T16 13H8q0 1.65 1.175 2.825T12 17M7 9h4q0-.825-.587-1.412T9 7t-1.412.588T7 9m6 0h4q0-.825-.587-1.412T15 7t-1.412.588T13 9m-1 13q-1.875 0-3.512-.712t-2.85-1.925-1.925-2.85T3 13V2h18v11q0 1.875-.712 3.513t-1.925 2.85-2.85 1.925T12 22m0-2q2.9 0 4.95-2.05T19 13V4H5v9q0 2.9 2.05 4.95T12 20m0-8"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 11.334q1.1 0 1.884-.784t.783-1.883H5.333q0 1.1.784 1.883T8 11.334M4.667 6h2.666q0-.55-.391-.942T6 4.667t-.942.391T4.667 6m4 0h2.667q0-.55-.392-.942T10 4.667t-.941.391T8.667 6M8 14.667q-1.25 0-2.342-.475t-1.9-1.283-1.283-1.9T2 8.667V1.333h12v7.334q0 1.25-.475 2.342t-1.283 1.9-1.9 1.283T8 14.667m0-1.333q1.934 0 3.3-1.367t1.367-3.3v-6H3.333v6q0 1.933 1.367 3.3T8 13.334M8 8"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 17q1.65 0 2.825-1.175T16 13H8q0 1.65 1.175 2.825T12 17m0 5q-1.875 0-3.512-.712t-2.85-1.925-1.925-2.85T3 13V2h18v11q0 1.875-.712 3.513t-1.925 2.85-2.85 1.925T12 22M7 9h4q0-.825-.587-1.412T9 7t-1.412.588T7 9m6 0h4q0-.825-.587-1.412T15 7t-1.412.588T13 9"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 11.334q1.1 0 1.884-.784t.783-1.883H5.333q0 1.1.784 1.883T8 11.334m0 3.333q-1.25 0-2.342-.475t-1.9-1.283-1.283-1.9T2 8.667V1.333h12v7.334q0 1.25-.475 2.342t-1.283 1.9-1.9 1.283T8 14.667M4.667 6h2.666q0-.55-.391-.942T6 4.667t-.942.391T4.667 6m4 0h2.667q0-.55-.392-.942T10 4.667t-.941.391T8.667 6"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 17q1.65 0 2.825-1.175T16 13H8q0 1.65 1.175 2.825T12 17M7 9h4q0-.825-.587-1.412T9 7t-1.412.588T7 9m6 0h4q0-.825-.587-1.412T15 7t-1.412.588T13 9m-1 13q-1.875 0-3.512-.712t-2.85-1.925-1.925-2.85T3 13V2h18v11q0 1.875-.712 3.513t-1.925 2.85-2.85 1.925T12 22m0-2q2.9 0 4.95-2.05T19 13V4H5v9q0 2.9 2.05 4.95T12 20m0-8"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 11.334q1.1 0 1.884-.784t.783-1.883H5.333q0 1.1.784 1.883T8 11.334M4.667 6h2.666q0-.55-.391-.942T6 4.667t-.942.391T4.667 6m4 0h2.667q0-.55-.392-.942T10 4.667t-.941.391T8.667 6M8 14.667q-1.25 0-2.342-.475t-1.9-1.283-1.283-1.9T2 8.667V1.333h12v7.334q0 1.25-.475 2.342t-1.283 1.9-1.9 1.283T8 14.667m0-1.333q1.934 0 3.3-1.367t1.367-3.3v-6H3.333v6q0 1.933 1.367 3.3T8 13.334M8 8"/></> }
    }
};

export function ComedyMask({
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

ComedyMask.displayName = "ComedyMask";
