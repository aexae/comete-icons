import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 21q-3.75 0-6.375-2.625T3 12t2.625-6.375T12 3q.35 0 .688.025t.662.075q-1.025.725-1.638 1.888T11.1 7.5q0 2.25 1.575 3.825T16.5 12.9q1.375 0 2.525-.613T20.9 10.65q.05.325.075.662T21 12q0 3.75-2.625 6.375T12 21m0-2q2.2 0 3.95-1.213t2.55-3.162q-.5.125-1 .2t-1 .075q-3.075 0-5.238-2.163T9.1 7.5q0-.5.075-1t.2-1q-1.95.8-3.163 2.55T5 12q0 2.9 2.05 4.95T12 19m-.25-6.75"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 16q-3.333 0-5.667-2.333T0 8t2.333-5.667T8 0q.31 0 .612.023T9.2.09q-.91.644-1.456 1.677T7.2 4q0 2 1.4 3.4T12 8.8q1.222 0 2.245-.544T15.912 6.8q.044.29.066.59T16 8q0 3.333-2.334 5.667T8 16m0-1.778q1.956 0 3.512-1.077t2.266-2.812q-.445.112-.889.179t-.89.067q-2.733 0-4.655-1.923T5.423 4q0-.444.066-.89t.178-.887q-1.734.71-2.811 2.266T1.777 8q0 2.579 1.823 4.4T8 14.222m-.223-6"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 21q-3.75 0-6.375-2.625T3 12t2.625-6.375T12 3q.35 0 .688.025t.662.075q-1.025.725-1.638 1.888T11.1 7.5q0 2.25 1.575 3.825T16.5 12.9q1.375 0 2.525-.613T20.9 10.65q.05.325.075.662T21 12q0 3.75-2.625 6.375T12 21"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 16q-3.333 0-5.667-2.333T0 8t2.333-5.667T8 0q.31 0 .612.023T9.2.09q-.91.644-1.456 1.677T7.2 4q0 2 1.4 3.4T12 8.8q1.222 0 2.245-.544T15.912 6.8q.044.29.066.59T16 8q0 3.333-2.334 5.667T8 16"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 21q-3.75 0-6.375-2.625T3 12t2.625-6.375T12 3q.35 0 .688.025t.662.075q-1.025.725-1.638 1.888T11.1 7.5q0 2.25 1.575 3.825T16.5 12.9q1.375 0 2.525-.613T20.9 10.65q.05.325.075.662T21 12q0 3.75-2.625 6.375T12 21m0-2q2.2 0 3.95-1.213t2.55-3.162q-.5.125-1 .2t-1 .075q-3.075 0-5.238-2.163T9.1 7.5q0-.5.075-1t.2-1q-1.95.8-3.163 2.55T5 12q0 2.9 2.05 4.95T12 19m-.25-6.75"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 16q-3.333 0-5.667-2.333T0 8t2.333-5.667T8 0q.31 0 .612.023T9.2.09q-.91.644-1.456 1.677T7.2 4q0 2 1.4 3.4T12 8.8q1.222 0 2.245-.544T15.912 6.8q.044.29.066.59T16 8q0 3.333-2.334 5.667T8 16m0-1.778q1.956 0 3.512-1.077t2.266-2.812q-.445.112-.889.179t-.89.067q-2.733 0-4.655-1.923T5.423 4q0-.444.066-.89t.178-.887q-1.734.71-2.811 2.266T1.777 8q0 2.579 1.823 4.4T8 14.222m-.223-6"/></> }
    }
};

export function DarkMode({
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

DarkMode.displayName = "DarkMode";
