import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M16.459 22v-3.535h-3.535V16.11h3.535v-3.535h2.356v3.535h3.535v2.356h-3.535V22zM2.321 18.495v-2.357h8.335a7 7 0 0 0-.073 1.179q.015.559.103 1.178zm0-4.713v-2.356h11.37q-.678.47-1.223 1.06a7.4 7.4 0 0 0-.957 1.296zm0-4.713V6.713h17.673v2.356zm0-4.713V2h17.673v2.356z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M11.295 15.988v-2.823H8.47v-1.883h2.824V8.458h1.882v2.825H16v1.882h-2.823v2.823zM0 13.187v-1.882h6.66a5.6 5.6 0 0 0-.06.94q.013.448.083.942zm0-3.764V7.542h9.082q-.54.375-.976.846a6 6 0 0 0-.764 1.036zm0-3.766v-1.88h14.119v1.881zm0-3.764V.013h14.119v1.881z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M16.459 22v-3.535h-3.535V16.11h3.535v-3.535h2.356v3.535h3.535v2.356h-3.535V22zM2.321 18.495v-2.357h8.335a7 7 0 0 0-.073 1.179q.015.559.103 1.178zm0-4.713v-2.356h11.37q-.678.47-1.223 1.06a7.4 7.4 0 0 0-.957 1.296zm0-4.713V6.713h17.673v2.356zm0-4.713V2h17.673v2.356z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M11.295 15.988v-2.823H8.47v-1.883h2.824V8.458h1.882v2.825H16v1.882h-2.823v2.823zM0 13.187v-1.882h6.66a5.6 5.6 0 0 0-.06.94q.013.448.083.942zm0-3.764V7.542h9.082q-.54.375-.976.846a6 6 0 0 0-.764 1.036zm0-3.766v-1.88h14.119v1.881zm0-3.764V.013h14.119v1.881z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="M2.32 16.138v2.357h8.366a10 10 0 0 1-.103-1.178q-.015-.56.073-1.179zm0-4.712v2.356h9.19a7.4 7.4 0 0 1 2.18-2.356zm0-4.713v2.356h17.674V6.713zM2.32 2v2.356h17.674V2z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M16.459 22v-3.535h-3.535V16.11h3.535v-3.535h2.356v3.535h3.535v2.356h-3.535V22z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M0 11.306v1.881h6.682a9 9 0 0 1-.083-.942 5.6 5.6 0 0 1 .06-.94zm0-3.764v1.882h7.342a5.9 5.9 0 0 1 1.74-1.882zm0-3.766v1.882h14.118V3.776zM0 .012v1.882h14.118V.012z" clipRule="evenodd"/><path fill="var(--icon-information)" d="M11.294 15.988v-2.823H8.47v-1.883h2.824V8.458h1.883v2.825H16v1.882h-2.823v2.823z"/></> }
    }
};

export function AddText({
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

AddText.displayName = "AddText";
