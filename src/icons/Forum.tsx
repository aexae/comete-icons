import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7 18q-.425 0-.712-.288T6 17v-2h13V6h2q.425 0 .713.288T22 7v15l-4-4zm-5-1V3q0-.425.288-.712T3 2h13q.425 0 .713.288T17 3v9q0 .425-.288.713T16 13H6zm13-6V4H4v7zM4 11V4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4.667 12q-.284 0-.475-.191T4 11.334V10h8.667V4H14q.284 0 .475.192t.192.475v10L12 12zm-3.334-.666V2q0-.283.192-.475T2 1.333h8.667q.283 0 .475.192t.192.475v6q0 .283-.192.475t-.475.192H4zm8.667-4V2.666H2.667v4.666zm-7.333 0V2.666z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7 18q-.425 0-.712-.288T6 17v-2h13V6h2q.425 0 .713.288T22 7v15l-4-4zm-5-1V3q0-.425.288-.712T3 2h13q.425 0 .713.288T17 3v9q0 .425-.288.713T16 13H6z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4.667 12q-.284 0-.475-.191T4 11.334V10h8.667V4H14q.284 0 .475.192t.192.475v10L12 12zm-3.334-.666V2q0-.283.192-.475T2 1.333h8.667q.283 0 .475.192t.192.475v6q0 .283-.192.475t-.475.192H4z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M7 18q-.425 0-.712-.288T6 17v-2h13V6h2q.425 0 .713.288T22 7v15l-4-4zm-5-1V3q0-.425.288-.712T3 2h13q.425 0 .713.288T17 3v9q0 .425-.288.713T16 13H6zm13-6V4H4v7zM4 11V4z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M4.667 12q-.284 0-.475-.191T4 11.334V10h8.667V4H14q.284 0 .475.192t.192.475v10L12 12zm-3.334-.666V2q0-.283.192-.475T2 1.333h8.667q.283 0 .475.192t.192.475v6q0 .283-.192.475t-.475.192H4zm8.667-4V2.666H2.667v4.666zm-7.333 0V2.666z"/></> }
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
