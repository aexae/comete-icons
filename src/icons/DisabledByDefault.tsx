import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m8.4 17 3.6-3.6 3.6 3.6 1.4-1.4-3.6-3.6L17 8.4 15.6 7 12 10.6 8.4 7 7 8.4l3.6 3.6L7 15.6zM5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm0-2h14V5H5zM5 5v14z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="m4.8 12.445 3.2-3.2 3.2 3.2 1.245-1.245-3.2-3.2 3.2-3.2L11.2 3.556 8 6.756l-3.2-3.2L3.556 4.8l3.2 3.2-3.2 3.2zM1.777 16q-.733 0-1.254-.521T0 14.223V1.777Q0 1.044.523.523T1.777 0h12.446q.733 0 1.256.523t.52 1.254v12.446q0 .733-.52 1.256t-1.256.52zm0-1.777h12.446V1.777H1.777zm0-12.446v12.446z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m8.4 17 3.6-3.6 3.6 3.6 1.4-1.4-3.6-3.6L17 8.4 15.6 7 12 10.6 8.4 7 7 8.4l3.6 3.6L7 15.6zM5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="m4.8 12.445 3.2-3.2 3.2 3.2 1.245-1.245-3.2-3.2 3.2-3.2L11.2 3.556 8 6.756l-3.2-3.2L3.556 4.8l3.2 3.2-3.2 3.2zM1.777 16q-.733 0-1.254-.521T0 14.223V1.777Q0 1.044.523.523T1.777 0h12.446q.733 0 1.256.523t.52 1.254v12.446q0 .733-.52 1.256t-1.256.52z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m8.4 17 3.6-3.6 3.6 3.6 1.4-1.4-3.6-3.6L17 8.4 15.6 7 12 10.6 8.4 7 7 8.4l3.6 3.6L7 15.6zM5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm0-2h14V5H5zM5 5v14z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="m4.8 12.445 3.2-3.2 3.2 3.2 1.245-1.245-3.2-3.2 3.2-3.2L11.2 3.556 8 6.756l-3.2-3.2L3.556 4.8l3.2 3.2-3.2 3.2zM1.777 16q-.733 0-1.254-.521T0 14.223V1.777Q0 1.044.523.523T1.777 0h12.446q.733 0 1.256.523t.52 1.254v12.446q0 .733-.52 1.256t-1.256.52zm0-1.777h12.446V1.777H1.777zm0-12.446v12.446z"/></> }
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
