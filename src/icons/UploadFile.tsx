import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 19h2v-4.175l1.6 1.6L16 15l-4-4-4 4 1.425 1.4L11 14.825zm-5 3q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V4q0-.824.588-1.412A1.93 1.93 0 0 1 6 2h8l6 6v12q0 .824-.587 1.413A1.93 1.93 0 0 1 18 22zm7-13V4H6v16h12V9z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.2 13.6h1.6v-3.34l1.28 1.28 1.12-1.14L8 7.2l-3.2 3.2 1.14 1.12 1.26-1.26zm-4 2.4q-.661 0-1.13-.47a1.55 1.55 0 0 1-.47-1.13V1.6q0-.661.47-1.13Q2.541 0 3.2 0h6.4l4.8 4.8v9.6q0 .66-.47 1.13T12.8 16zM8.8 5.6v-4H3.2v12.8h9.6V5.6z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 19h2v-4.175l1.6 1.6L16 15l-4-4-4 4 1.425 1.4L11 14.825zm-5 3q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V4q0-.824.588-1.412A1.93 1.93 0 0 1 6 2h8l6 6v12q0 .824-.587 1.413A1.93 1.93 0 0 1 18 22zm7-13V4H6v16h12V9z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.2 13.6h1.6v-3.34l1.28 1.28 1.12-1.14L8 7.2l-3.2 3.2 1.14 1.12 1.26-1.26zm-4 2.4q-.661 0-1.13-.47a1.55 1.55 0 0 1-.47-1.13V1.6q0-.661.47-1.13Q2.541 0 3.2 0h6.4l4.8 4.8v9.6q0 .66-.47 1.13T12.8 16zM8.8 5.6v-4H3.2v12.8h9.6V5.6z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="M5.855 21.413Q6.442 22 7.267 22h12q.824 0 1.413-.587.587-.588.587-1.413V8l-6-6h-8q-.824 0-1.412.588A1.93 1.93 0 0 0 5.267 4v16q0 .825.588 1.413M14.267 4v5h5v11h-12V4z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M12.267 19h2v-4.174l1.6 1.6 1.4-1.425-4-4-4 4 1.425 1.4 1.575-1.575z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M2.07 15.53q.47.47 1.13.47h9.6q.66 0 1.13-.47t.47-1.13V4.8L9.6 0H3.2q-.661 0-1.13.47Q1.6.94 1.6 1.6v12.8q0 .66.47 1.13M8.8 1.6v4h4v8.8H3.2V1.6z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M7.2 13.6h1.6v-3.34l1.28 1.28 1.12-1.14L8 7.2l-3.2 3.2 1.14 1.12 1.26-1.26z"/></> }
    }
};

export function UploadFile({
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

UploadFile.displayName = "UploadFile";
