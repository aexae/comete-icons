import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 17.5q1.875 0 3.188-1.312T16.5 13t-1.312-3.187T12 8.5 8.813 9.813 7.5 13t1.313 3.188T12 17.5m0-2q-1.05 0-1.775-.725T9.5 13t.725-1.775T12 10.5t1.775.725T14.5 13t-.725 1.775T12 15.5M4 21q-.825 0-1.412-.587T2 19V7q0-.825.588-1.412T4 5h3.15L9 3h6l1.85 2H20q.825 0 1.413.588T22 7v12q0 .825-.587 1.413T20 21zm0-2h16V7h-4.05l-1.825-2h-4.25L8.05 7H4zm8-6"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 11.667q1.25 0 2.125-.875T11 8.667t-.875-2.125T8 5.667t-2.125.875T5 8.667t.875 2.125T8 11.667m0-1.333q-.7 0-1.183-.484t-.484-1.183.484-1.184T8 7t1.184.483.483 1.184-.483 1.183T8 10.334M2.667 14q-.55 0-.942-.391t-.392-.942v-8q0-.55.392-.942t.942-.392h2.1L6 2h4l1.234 1.333h2.1q.55 0 .941.392t.392.942v8q0 .55-.392.942t-.941.391zm0-1.333h10.667v-8h-2.7L9.417 3.333H6.583L5.367 4.667h-2.7zm5.333-4"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 17.5q1.875 0 3.188-1.312T16.5 13t-1.312-3.187T12 8.5 8.813 9.813 7.5 13t1.313 3.188T12 17.5m0-2q-1.05 0-1.775-.725T9.5 13t.725-1.775T12 10.5t1.775.725T14.5 13t-.725 1.775T12 15.5M4 21q-.825 0-1.412-.587T2 19V7q0-.825.588-1.412T4 5h3.15L9 3h6l1.85 2H20q.825 0 1.413.588T22 7v12q0 .825-.587 1.413T20 21z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 11.667q1.25 0 2.125-.875T11 8.667t-.875-2.125T8 5.667t-2.125.875T5 8.667t.875 2.125T8 11.667m0-1.333q-.7 0-1.183-.484t-.484-1.183.484-1.184T8 7t1.184.483.483 1.184-.483 1.183T8 10.334M2.667 14q-.55 0-.942-.391t-.392-.942v-8q0-.55.392-.942t.942-.392h2.1L6 2h4l1.234 1.333h2.1q.55 0 .941.392t.392.942v8q0 .55-.392.942t-.941.391z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12 17.5q1.875 0 3.188-1.312T16.5 13t-1.312-3.187T12 8.5 8.813 9.813 7.5 13t1.313 3.188T12 17.5m0-2q-1.05 0-1.775-.725T9.5 13t.725-1.775T12 10.5t1.775.725T14.5 13t-.725 1.775T12 15.5M4 21q-.825 0-1.412-.587T2 19V7q0-.825.588-1.412T4 5h3.15L9 3h6l1.85 2H20q.825 0 1.413.588T22 7v12q0 .825-.587 1.413T20 21zm0-2h16V7h-4.05l-1.825-2h-4.25L8.05 7H4zm8-6"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8 11.667q1.25 0 2.125-.875T11 8.667t-.875-2.125T8 5.667t-2.125.875T5 8.667t.875 2.125T8 11.667m0-1.333q-.7 0-1.183-.484t-.484-1.183.484-1.184T8 7t1.184.483.483 1.184-.483 1.183T8 10.334M2.667 14q-.55 0-.942-.391t-.392-.942v-8q0-.55.392-.942t.942-.392h2.1L6 2h4l1.234 1.333h2.1q.55 0 .941.392t.392.942v8q0 .55-.392.942t-.941.391zm0-1.333h10.667v-8h-2.7L9.417 3.333H6.583L5.367 4.667h-2.7zm5.333-4"/></> }
    }
};

export function PhotoCamera({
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

PhotoCamera.displayName = "PhotoCamera";
