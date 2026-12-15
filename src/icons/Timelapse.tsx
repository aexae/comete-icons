import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 18q2.5 0 4.25-1.75T18 12t-1.75-4.25T12 6v6l-4.25 4.25q.875.825 1.963 1.288T12 18m0 4q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12t2.325 5.675T12 20m0-8"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 12.8q2 0 3.4-1.4T12.8 8t-1.4-3.4T8 3.2V8l-3.4 3.4q.7.66 1.57 1.03T8 12.8M8 16q-1.66 0-3.12-.63t-2.54-1.71-1.71-2.54T0 8t.63-3.12 1.71-2.54T4.88.63 8 0t3.12.63 2.54 1.71 1.71 2.54T16 8t-.63 3.12-1.71 2.54-2.54 1.71T8 16m0-1.6q2.68 0 4.54-1.86T14.4 8t-1.86-4.54T8 1.6 3.46 3.46 1.6 8t1.86 4.54T8 14.4M8 8"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 18q2.5 0 4.25-1.75T18 12t-1.75-4.25T12 6v6l-4.25 4.25q.875.825 1.963 1.288T12 18m0 4q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 12.8q2 0 3.4-1.4T12.8 8t-1.4-3.4T8 3.2V8l-3.4 3.4q.7.66 1.57 1.03T8 12.8M8 16q-1.66 0-3.12-.63t-2.54-1.71-1.71-2.54T0 8t.63-3.12 1.71-2.54T4.88.63 8 0t3.12.63 2.54 1.71 1.71 2.54T16 8t-.63 3.12-1.71 2.54-2.54 1.71T8 16"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 18q2.5 0 4.25-1.75T18 12t-1.75-4.25T12 6v6l-4.25 4.25q.875.825 1.963 1.288T12 18m0 4q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12t2.325 5.675T12 20m0-8"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 12.8q2 0 3.4-1.4T12.8 8t-1.4-3.4T8 3.2V8l-3.4 3.4q.7.66 1.57 1.03T8 12.8M8 16q-1.66 0-3.12-.63t-2.54-1.71-1.71-2.54T0 8t.63-3.12 1.71-2.54T4.88.63 8 0t3.12.63 2.54 1.71 1.71 2.54T16 8t-.63 3.12-1.71 2.54-2.54 1.71T8 16m0-1.6q2.68 0 4.54-1.86T14.4 8t-1.86-4.54T8 1.6 3.46 3.46 1.6 8t1.86 4.54T8 14.4M8 8"/></> }
    }
};

export function Timelapse({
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

Timelapse.displayName = "Timelapse";
