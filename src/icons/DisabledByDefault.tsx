import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m8.4 17 3.6-3.6 3.6 3.6 1.4-1.4-3.6-3.6L17 8.4 15.6 7 12 10.6 8.4 7 7 8.4l3.6 3.6L7 15.6zM5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm0-2h14V5H5zM5 5v14z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="m5.6 11.334 2.4-2.4 2.4 2.4.934-.934-2.4-2.4 2.4-2.4-.934-.933-2.4 2.4-2.4-2.4-.933.933 2.4 2.4-2.4 2.4zM3.333 14q-.55 0-.941-.391T2 12.667V3.333q0-.55.392-.941T3.333 2h9.334q.55 0 .942.392t.391.941v9.334q0 .55-.391.942t-.942.391zm0-1.333h9.334V3.333H3.333zm0-9.334v9.334z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m8.4 17 3.6-3.6 3.6 3.6 1.4-1.4-3.6-3.6L17 8.4 15.6 7 12 10.6 8.4 7 7 8.4l3.6 3.6L7 15.6zM5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="m5.6 11.334 2.4-2.4 2.4 2.4.934-.934-2.4-2.4 2.4-2.4-.934-.933-2.4 2.4-2.4-2.4-.933.933 2.4 2.4-2.4 2.4zM3.333 14q-.55 0-.941-.391T2 12.667V3.333q0-.55.392-.941T3.333 2h9.334q.55 0 .942.392t.391.941v9.334q0 .55-.391.942t-.942.391z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m8.4 17 3.6-3.6 3.6 3.6 1.4-1.4-3.6-3.6L17 8.4 15.6 7 12 10.6 8.4 7 7 8.4l3.6 3.6L7 15.6zM5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm0-2h14V5H5zM5 5v14z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="m5.6 11.334 2.4-2.4 2.4 2.4.934-.934-2.4-2.4 2.4-2.4-.934-.933-2.4 2.4-2.4-2.4-.933.933 2.4 2.4-2.4 2.4zM3.333 14q-.55 0-.941-.391T2 12.667V3.333q0-.55.392-.941T3.333 2h9.334q.55 0 .942.392t.391.941v9.334q0 .55-.391.942t-.942.391zm0-1.333h9.334V3.333H3.333zm0-9.334v9.334z"/></> }
    }
};

export function DisabledByDefault({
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

DisabledByDefault.displayName = "DisabledByDefault";
