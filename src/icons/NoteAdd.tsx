import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 18h2v-3h3v-2h-3v-3h-2v3H8v2h3zm-5 4q-.825 0-1.412-.587T4 20V4q0-.825.588-1.412T6 2h8l6 6v12q0 .825-.587 1.413T18 22zm7-13V4H6v16h12V9zM6 4v5zv16z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.2 12.8h1.6v-2.4h2.4V8.8H8.8V6.4H7.2v2.4H4.8v1.6h2.4zm-4 3.2q-.66 0-1.13-.47T1.6 14.4V1.6q0-.66.47-1.13T3.2 0h6.4l4.8 4.8v9.6q0 .66-.47 1.13T12.8 16zM8.8 5.6v-4H3.2v12.8h9.6V5.6zm-5.6-4v4zv12.8z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 18h2v-3h3v-2h-3v-3h-2v3H8v2h3zm-5 4q-.825 0-1.412-.587T4 20V4q0-.825.588-1.412T6 2h8l6 6v12q0 .825-.587 1.413T18 22zm7-13h5l-5-5z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.2 12.8h1.6v-2.4h2.4V8.8H8.8V6.4H7.2v2.4H4.8v1.6h2.4zm-4 3.2q-.66 0-1.13-.47T1.6 14.4V1.6q0-.66.47-1.13T3.2 0h6.4l4.8 4.8v9.6q0 .66-.47 1.13T12.8 16zM8.8 5.6h4l-4-4z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 18h2v-3h3v-2h-3v-3h-2v3H8v2h3zm-5 4q-.825 0-1.412-.587T4 20V4q0-.825.588-1.412T6 2h8l6 6v12q0 .825-.587 1.413T18 22zm7-13V4H6v16h12V9zM6 4v5zv16z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.2 12.8h1.6v-2.4h2.4V8.8H8.8V6.4H7.2v2.4H4.8v1.6h2.4zm-4 3.2q-.66 0-1.13-.47T1.6 14.4V1.6q0-.66.47-1.13T3.2 0h6.4l4.8 4.8v9.6q0 .66-.47 1.13T12.8 16zM8.8 5.6v-4H3.2v12.8h9.6V5.6zm-5.6-4v4zv12.8z"/></> }
    }
};

export function NoteAdd({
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

NoteAdd.displayName = "NoteAdd";
