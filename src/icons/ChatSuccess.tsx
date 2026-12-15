import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M2 22.001v-18q0-.824.587-1.413A1.93 1.93 0 0 1 4 2.001h16q.824 0 1.413.587.587.588.587 1.413v12q0 .825-.587 1.412a1.93 1.93 0 0 1-1.413.588H6zm3.15-6H20v-12H4v13.125z"/><path fill="currentColor" d="M10.333 14 7 10.596l1.167-1.192 2.166 2.213L15.833 6 17 7.191z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><g fill="currentColor"><path d="M0 16V1.6Q0 .94.47.471.94.001 1.6.001h12.8q.66 0 1.13.47t.47 1.13V11.2q0 .66-.47 1.13a1.54 1.54 0 0 1-1.13.47H3.2zm2.52-4.8H14.4V1.6H1.6v10.5z"/><path d="M6.667 9.599 4 6.875l.932-.951 1.735 1.77L11.067 3.2l.932.952z"/></g></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M2 22.001v-18q0-.824.587-1.413A1.93 1.93 0 0 1 4 2.001h16q.824 0 1.413.587.587.588.587 1.413v12q0 .825-.587 1.412a1.93 1.93 0 0 1-1.413.588H6zm3.15-6H20v-12H4v13.125z"/><path fill="currentColor" d="M10.333 14 7 10.596l1.167-1.192 2.166 2.213L15.833 6 17 7.191z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><g fill="currentColor"><path d="M0 16V1.6Q0 .94.47.471.94.001 1.6.001h12.8q.66 0 1.13.47t.47 1.13V11.2q0 .66-.47 1.13a1.54 1.54 0 0 1-1.13.47H3.2zm2.52-4.8H14.4V1.6H1.6v10.5z"/><path d="M6.667 9.599 4 6.875l.932-.951 1.735 1.77L11.067 3.2l.932.952z"/></g></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M2 22.001v-18q0-.824.587-1.413A1.93 1.93 0 0 1 4 2.001h16q.824 0 1.413.587.587.588.587 1.413v12q0 .825-.587 1.412a1.93 1.93 0 0 1-1.413.588H6zm3.15-6H20v-12H4v13.125z"/><path fill="currentColor" d="M10.333 14 7 10.596l1.167-1.192 2.166 2.213L15.833 6 17 7.191z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><g fill="currentColor"><path d="M0 16V1.6Q0 .94.47.471.94.001 1.6.001h12.8q.66 0 1.13.47t.47 1.13V11.2q0 .66-.47 1.13a1.54 1.54 0 0 1-1.13.47H3.2zm2.52-4.8H14.4V1.6H1.6v10.5z"/><path d="M6.667 9.599 4 6.875l.932-.951 1.735 1.77L11.067 3.2l.932.952z"/></g></> }
    }
};

export function ChatSuccess({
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

ChatSuccess.displayName = "ChatSuccess";
