import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m9.4 14.001 2.6-2.6 2.6 2.6 1.4-1.4-2.6-2.6 2.6-2.6-1.4-1.4-2.6 2.6-2.6-2.6-1.4 1.4 2.6 2.6-2.6 2.6zm-7.4 8v-18q0-.824.587-1.413A1.93 1.93 0 0 1 4 2.001h16q.824 0 1.413.587.587.588.587 1.413v12q0 .825-.587 1.412a1.93 1.93 0 0 1-1.413.588H6zm3.15-6H20v-12H4v13.125z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M6.267 9.334 8 7.601l1.733 1.733.934-.933-1.734-1.734 1.734-1.733-.934-.933L8 5.734 6.267 4.001l-.934.933 1.734 1.733-1.734 1.734zm-4.934 5.333v-12q0-.55.392-.941.392-.392.942-.392h10.666q.55 0 .942.392.392.391.392.941v8q0 .55-.392.942a1.28 1.28 0 0 1-.942.392H4zm2.1-4h9.9v-8H2.667v8.75z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m9.4 14.001 2.6-2.6 2.6 2.6 1.4-1.4-2.6-2.6 2.6-2.6-1.4-1.4-2.6 2.6-2.6-2.6-1.4 1.4 2.6 2.6-2.6 2.6zm-7.4 8v-18q0-.824.587-1.413A1.93 1.93 0 0 1 4 2.001h16q.824 0 1.413.587.587.588.587 1.413v12q0 .825-.587 1.412a1.93 1.93 0 0 1-1.413.588H6zm3.15-6H20v-12H4v13.125z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M6.267 9.334 8 7.601l1.733 1.733.934-.933-1.734-1.734 1.734-1.733-.934-.933L8 5.734 6.267 4.001l-.934.933 1.734 1.733-1.734 1.734zm-4.934 5.333v-12q0-.55.392-.941.392-.392.942-.392h10.666q.55 0 .942.392.392.391.392.941v8q0 .55-.392.942a1.28 1.28 0 0 1-.942.392H4zm2.1-4h9.9v-8H2.667v8.75z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="m9.4 14.001 2.6-2.6 2.6 2.6 1.4-1.4-2.6-2.6 2.6-2.6-1.4-1.4-2.6 2.6-2.6-2.6-1.4 1.4 2.6 2.6-2.6 2.6zm-7.4 8v-18q0-.824.587-1.413A1.93 1.93 0 0 1 4 2.001h16q.824 0 1.413.587.587.588.587 1.413v12q0 .825-.587 1.412a1.93 1.93 0 0 1-1.413.588H6zm3.15-6H20v-12H4v13.125z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M6.267 9.334 8 7.601l1.733 1.733.934-.933-1.734-1.734 1.734-1.733-.934-.933L8 5.734 6.267 4.001l-.934.933 1.734 1.733-1.734 1.734zm-4.934 5.333v-12q0-.55.392-.941.392-.392.942-.392h10.666q.55 0 .942.392.392.391.392.941v8q0 .55-.392.942a1.28 1.28 0 0 1-.942.392H4zm2.1-4h9.9v-8H2.667v8.75z"/></> }
    }
};

export function ChatError({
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

ChatError.displayName = "ChatError";
