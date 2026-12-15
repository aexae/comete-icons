import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M16.5 20h1v-4h-1zm.5-5q.2 0 .35-.15t.15-.35-.15-.35T17 14t-.35.15-.15.35.15.35.35.15M5 4v16zv5zm2 10h3.675q.275-.575.638-1.075t.812-.925H7zm0 4h3.075Q10 17.5 10 17t.075-1H7zm-2 4q-.825 0-1.412-.587T3 20V4q0-.825.588-1.412T5 2h8l6 6v2.3q-.475-.15-.975-.225T17 10V9h-5V4H5v16h5.675q.275.575.638 1.075t.812.925zm12-10q2.075 0 3.538 1.463T22 17t-1.463 3.538T17 22t-3.537-1.463T12 17t1.463-3.537T17 12"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M11.2 14.4h.8v-3.2h-.8zm.4-4q.16 0 .28-.12T12 10t-.12-.28-.28-.12-.28.12-.12.28.12.28.28.12M2 1.6v12.8zv4zm1.6 8h2.94q.22-.46.51-.86T7.7 8H3.6zm0 3.2h2.46Q6 12.4 6 12t.06-.8H3.6zM2 16q-.66 0-1.13-.47T.4 14.4V1.6Q.4.94.87.47T2 0h6.4l4.8 4.8v1.84q-.38-.12-.78-.18t-.82-.06v-.8h-4v-4H2v12.8h4.54q.22.46.51.86t.65.74zm9.6-8q1.66 0 2.83 1.17T15.6 12t-1.17 2.83T11.6 16t-2.83-1.17T7.6 12t1.17-2.83T11.6 8"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M16.5 20h1v-4h-1zm.5-5q.2 0 .35-.15t.15-.35-.15-.35T17 14t-.35.15-.15.35.15.35.35.15m0 7q-2.075 0-3.537-1.463T12 17t1.463-3.537T17 12t3.538 1.463T22 17t-1.463 3.538T17 22M12 9h5l-5-5 5 5-5-5zM5 22q-.825 0-1.412-.587T3 20V4q0-.825.588-1.412T5 2h8l6 6v2.3q-.5-.15-1-.225T17 10q-1.425 0-2.687.538T12.1 12H7v2h3.675q-.225.475-.375.975T10.075 16H7v2h3.075q.175 1.125.7 2.163T12.125 22z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M11.2 14.4h.8v-3.2h-.8zm.4-4q.16 0 .28-.12T12 10t-.12-.28-.28-.12-.28.12-.12.28.12.28.28.12m0 5.6q-1.66 0-2.83-1.17T7.6 12t1.17-2.83T11.6 8t2.83 1.17T15.6 12t-1.17 2.83T11.6 16m-4-10.4h4l-4-4 4 4-4-4zM2 16q-.66 0-1.13-.47T.4 14.4V1.6Q.4.94.87.47T2 0h6.4l4.8 4.8v1.84q-.4-.12-.8-.18t-.8-.06q-1.14 0-2.15.43T7.68 8H3.6v1.6h2.94q-.18.38-.3.78t-.18.82H3.6v1.6h2.46q.14.9.56 1.73T7.7 16z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M16.5 20h1v-4h-1zm.5-5q.2 0 .35-.15t.15-.35-.15-.35T17 14t-.35.15-.15.35.15.35.35.15M5 4v16zv5zm2 10h3.675q.275-.575.638-1.075t.812-.925H7zm0 4h3.075Q10 17.5 10 17t.075-1H7zm-2 4q-.825 0-1.412-.587T3 20V4q0-.825.588-1.412T5 2h8l6 6v2.3q-.475-.15-.975-.225T17 10V9h-5V4H5v16h5.675q.275.575.638 1.075t.812.925zm12-10q2.075 0 3.538 1.463T22 17t-1.463 3.538T17 22t-3.537-1.463T12 17t1.463-3.537T17 12"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M11.2 14.4h.8v-3.2h-.8zm.4-4q.16 0 .28-.12T12 10t-.12-.28-.28-.12-.28.12-.12.28.12.28.28.12M2 1.6v12.8zv4zm1.6 8h2.94q.22-.46.51-.86T7.7 8H3.6zm0 3.2h2.46Q6 12.4 6 12t.06-.8H3.6zM2 16q-.66 0-1.13-.47T.4 14.4V1.6Q.4.94.87.47T2 0h6.4l4.8 4.8v1.84q-.38-.12-.78-.18t-.82-.06v-.8h-4v-4H2v12.8h4.54q.22.46.51.86t.65.74zm9.6-8q1.66 0 2.83 1.17T15.6 12t-1.17 2.83T11.6 16t-2.83-1.17T7.6 12t1.17-2.83T11.6 8"/></> }
    }
};

export function QuickReference({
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

QuickReference.displayName = "QuickReference";
