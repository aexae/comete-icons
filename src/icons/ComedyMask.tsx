import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 17q1.65 0 2.825-1.175T16 13H8q0 1.65 1.175 2.825T12 17M7 9h4q0-.825-.587-1.412T9 7t-1.412.588T7 9m6 0h4q0-.825-.587-1.412T15 7t-1.412.588T13 9m-1 13q-1.875 0-3.512-.712t-2.85-1.925-1.925-2.85T3 13V2h18v11q0 1.875-.712 3.513t-1.925 2.85-2.85 1.925T12 22m0-2q2.9 0 4.95-2.05T19 13V4H5v9q0 2.9 2.05 4.95T12 20m0-8"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 12q1.32 0 2.26-.94t.94-2.26H4.8q0 1.32.94 2.26T8 12M4 5.6h3.2q0-.66-.47-1.13T5.6 4t-1.13.47T4 5.6m4.8 0H12q0-.66-.47-1.13T10.4 4t-1.13.47T8.8 5.6M8 16q-1.5 0-2.81-.57t-2.28-1.54-1.54-2.28T.8 8.8V0h14.4v8.8q0 1.5-.57 2.81t-1.54 2.28-2.28 1.54T8 16m0-1.6q2.32 0 3.96-1.64T13.6 8.8V1.6H2.4v7.2q0 2.32 1.64 3.96T8 14.4M8 8"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 17q1.65 0 2.825-1.175T16 13H8q0 1.65 1.175 2.825T12 17m0 5q-1.875 0-3.512-.712t-2.85-1.925-1.925-2.85T3 13V2h18v11q0 1.875-.712 3.513t-1.925 2.85-2.85 1.925T12 22M7 9h4q0-.825-.587-1.412T9 7t-1.412.588T7 9m6 0h4q0-.825-.587-1.412T15 7t-1.412.588T13 9"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 12q1.32 0 2.26-.94t.94-2.26H4.8q0 1.32.94 2.26T8 12m0 4q-1.5 0-2.81-.57t-2.28-1.54-1.54-2.28T.8 8.8V0h14.4v8.8q0 1.5-.57 2.81t-1.54 2.28-2.28 1.54T8 16M4 5.6h3.2q0-.66-.47-1.13T5.6 4t-1.13.47T4 5.6m4.8 0H12q0-.66-.47-1.13T10.4 4t-1.13.47T8.8 5.6"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 17q1.65 0 2.825-1.175T16 13H8q0 1.65 1.175 2.825T12 17M7 9h4q0-.825-.587-1.412T9 7t-1.412.588T7 9m6 0h4q0-.825-.587-1.412T15 7t-1.412.588T13 9m-1 13q-1.875 0-3.512-.712t-2.85-1.925-1.925-2.85T3 13V2h18v11q0 1.875-.712 3.513t-1.925 2.85-2.85 1.925T12 22m0-2q2.9 0 4.95-2.05T19 13V4H5v9q0 2.9 2.05 4.95T12 20m0-8"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 12q1.32 0 2.26-.94t.94-2.26H4.8q0 1.32.94 2.26T8 12M4 5.6h3.2q0-.66-.47-1.13T5.6 4t-1.13.47T4 5.6m4.8 0H12q0-.66-.47-1.13T10.4 4t-1.13.47T8.8 5.6M8 16q-1.5 0-2.81-.57t-2.28-1.54-1.54-2.28T.8 8.8V0h14.4v8.8q0 1.5-.57 2.81t-1.54 2.28-2.28 1.54T8 16m0-1.6q2.32 0 3.96-1.64T13.6 8.8V1.6H2.4v7.2q0 2.32 1.64 3.96T8 14.4M8 8"/></> }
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
