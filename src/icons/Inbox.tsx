import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm0-2h14v-3h-3q-.75.95-1.787 1.475T12 18t-2.212-.525T8 16H5zm8.725-3.55Q14.5 14.9 14.8 14H19V5H5v9h4.2q.3.9 1.075 1.45T12 16t1.725-.55M5 19h14z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M1.777 16q-.733 0-1.254-.521T0 14.223V1.777Q0 1.044.523.523T1.777 0h12.446q.733 0 1.256.523t.52 1.254v12.446q0 .733-.52 1.256t-1.256.52zm0-1.777h12.446v-2.667h-2.667q-.667.844-1.59 1.31T8 13.334t-1.967-.466-1.589-1.311H1.777zm7.756-3.156q.69-.488.956-1.288h3.734v-8H1.777v8h3.734q.266.8.956 1.288T8 11.556t1.533-.49m-7.756 3.157h12.446z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm8.725-5.55Q14.5 14.9 14.8 14H19V5H5v9h4.2q.3.9 1.075 1.45T12 16t1.725-.55"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M1.777 16q-.733 0-1.254-.521T0 14.223V1.777Q0 1.044.523.523T1.777 0h12.446q.733 0 1.256.523t.52 1.254v12.446q0 .733-.52 1.256t-1.256.52zm7.756-4.933q.69-.488.956-1.288h3.734v-8H1.777v8h3.734q.266.8.956 1.288T8 11.556t1.533-.49"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm0-2h14v-3h-3q-.75.95-1.787 1.475T12 18t-2.212-.525T8 16H5zm8.725-3.55Q14.5 14.9 14.8 14H19V5H5v9h4.2q.3.9 1.075 1.45T12 16t1.725-.55M5 19h14z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M1.777 16q-.733 0-1.254-.521T0 14.223V1.777Q0 1.044.523.523T1.777 0h12.446q.733 0 1.256.523t.52 1.254v12.446q0 .733-.52 1.256t-1.256.52zm0-1.777h12.446v-2.667h-2.667q-.667.844-1.59 1.31T8 13.334t-1.967-.466-1.589-1.311H1.777zm7.756-3.156q.69-.488.956-1.288h3.734v-8H1.777v8h3.734q.266.8.956 1.288T8 11.556t1.533-.49m-7.756 3.157h12.446z"/></> }
    }
};

export function Inbox({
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

Inbox.displayName = "Inbox";
