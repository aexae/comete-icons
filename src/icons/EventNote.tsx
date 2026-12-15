import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 22q-.825 0-1.412-.587T3 20V6q0-.825.588-1.412T5 4h1V2h2v2h8V2h2v2h1q.825 0 1.413.588T21 6v14q0 .825-.587 1.413T19 22zm0-2h14V10H5zM5 8h14V6H5zm0 0V6zm2 6v-2h10v2zm0 4v-2h7v2z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M2.4 16q-.66 0-1.13-.47T.8 14.4V3.2q0-.66.47-1.13T2.4 1.6h.8V0h1.6v1.6h6.4V0h1.6v1.6h.8q.66 0 1.13.47t.47 1.13v11.2q0 .66-.47 1.13T13.6 16zm0-1.6h11.2v-8H2.4zm0-9.599h11.2v-1.6H2.4zm0 0v-1.6zm1.6 4.8V8h8v1.6zM4 12.8v-1.6h5.6v1.6z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7 14v-2h10v2zm0 4v-2h7v2zm-2 4q-.825 0-1.412-.587T3 20V6q0-.825.588-1.412T5 4h1V2h2v2h8V2h2v2h1q.825 0 1.413.588T21 6v14q0 .825-.587 1.413T19 22zm0-2h14V10H5z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4 9.6V8h8v1.6zm0 3.2v-1.6h5.6v1.6zM2.4 16q-.66 0-1.13-.47T.8 14.4V3.2q0-.66.47-1.13T2.4 1.6h.8V0h1.6v1.6h6.4V0h1.6v1.6h.8q.66 0 1.13.47t.47 1.13v11.2q0 .66-.47 1.13T13.6 16zm0-1.6h11.2v-8H2.4z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 22q-.825 0-1.412-.587T3 20V6q0-.825.588-1.412T5 4h1V2h2v2h8V2h2v2h1q.825 0 1.413.588T21 6v14q0 .825-.587 1.413T19 22zm0-2h14V10H5zM5 8h14V6H5zm0 0V6zm2 6v-2h10v2zm0 4v-2h7v2z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M2.4 16q-.66 0-1.13-.47T.8 14.4V3.2q0-.66.47-1.13T2.4 1.6h.8V0h1.6v1.6h6.4V0h1.6v1.6h.8q.66 0 1.13.47t.47 1.13v11.2q0 .66-.47 1.13T13.6 16zm0-1.6h11.2v-8H2.4zm0-9.599h11.2v-1.6H2.4zm0 0v-1.6zm1.6 4.8V8h8v1.6zM4 12.8v-1.6h5.6v1.6z"/></> }
    }
};

export function EventNote({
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

EventNote.displayName = "EventNote";
