import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7 18q-.425 0-.712-.288T6 17v-2h13V6h2q.425 0 .713.288T22 7v15l-4-4zm-5-1V3q0-.425.288-.712T3 2h13q.425 0 .713.288T17 3v9q0 .425-.288.713T16 13H6zm13-6V4H4v7zM4 11V4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4 12.8q-.34 0-.57-.23T3.2 12v-1.6h10.4V3.2h1.6q.34 0 .57.23T16 4v12l-3.2-3.2zM0 12V.8Q0 .46.23.23T.8 0h10.4q.34 0 .57.23T12 .8V8q0 .34-.23.57t-.57.23h-8zm10.4-4.8V1.6H1.6v5.598zm-8.8 0V1.6z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7 18q-.425 0-.712-.288T6 17v-2h13V6h2q.425 0 .713.288T22 7v15l-4-4zm-5-1V3q0-.425.288-.712T3 2h13q.425 0 .713.288T17 3v9q0 .425-.288.713T16 13H6z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4 12.8q-.34 0-.57-.23T3.2 12v-1.6h10.4V3.2h1.6q.34 0 .57.23T16 4v12l-3.2-3.2zM0 12V.8Q0 .46.23.23T.8 0h10.4q.34 0 .57.23T12 .8V8q0 .34-.23.57t-.57.23h-8z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7 18q-.425 0-.712-.288T6 17v-2h13V6h2q.425 0 .713.288T22 7v15l-4-4zm-5-1V3q0-.425.288-.712T3 2h13q.425 0 .713.288T17 3v9q0 .425-.288.713T16 13H6zm13-6V4H4v7zM4 11V4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4 12.8q-.34 0-.57-.23T3.2 12v-1.6h10.4V3.2h1.6q.34 0 .57.23T16 4v12l-3.2-3.2zM0 12V.8Q0 .46.23.23T.8 0h10.4q.34 0 .57.23T12 .8V8q0 .34-.23.57t-.57.23h-8zm10.4-4.8V1.6H1.6v5.598zm-8.8 0V1.6z"/></> }
    }
};

export function Forum({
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

Forum.displayName = "Forum";
