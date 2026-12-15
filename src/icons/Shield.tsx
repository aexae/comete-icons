import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 22q-3.475-.875-5.738-3.988T4 11.1V5l8-3 8 3v6.1q0 3.8-2.262 6.913T12 22m0-2.1q2.6-.825 4.3-3.3t1.7-5.5V6.375l-6-2.25-6 2.25V11.1q0 3.025 1.7 5.5t4.3 3.3m0-7.9"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 16q-2.78-.7-4.59-3.19T1.6 7.28V2.4L8 0l6.4 2.4v4.88q0 3.04-1.81 5.53T8 16m0-1.68q2.08-.66 3.44-2.64t1.36-4.4V3.5L8 1.7 3.2 3.5v3.78q0 2.42 1.36 4.4T8 14.32M8 8"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 22q-3.475-.875-5.738-3.988T4 11.1V5l8-3 8 3v6.1q0 3.8-2.262 6.913T12 22"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 16q-2.78-.7-4.59-3.19T1.6 7.28V2.4L8 0l6.4 2.4v4.88q0 3.04-1.81 5.53T8 16"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 22q-3.475-.875-5.738-3.988T4 11.1V5l8-3 8 3v6.1q0 3.8-2.262 6.913T12 22m0-2.1q2.6-.825 4.3-3.3t1.7-5.5V6.375l-6-2.25-6 2.25V11.1q0 3.025 1.7 5.5t4.3 3.3m0-7.9"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 16q-2.78-.7-4.59-3.19T1.6 7.28V2.4L8 0l6.4 2.4v4.88q0 3.04-1.81 5.53T8 16m0-1.68q2.08-.66 3.44-2.64t1.36-4.4V3.5L8 1.7 3.2 3.5v3.78q0 2.42 1.36 4.4T8 14.32M8 8"/></> }
    }
};

export function Shield({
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

Shield.displayName = "Shield";
