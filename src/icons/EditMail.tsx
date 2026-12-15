import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="M4 20.667q-.824 0-1.412-.612A2.05 2.05 0 0 1 2 18.583v-12.5q0-.86.587-1.471A1.9 1.9 0 0 1 4 4h16q.824 0 1.413.612.587.612.587 1.471v4.735h-2V8.167l-8 5.208-8-5.208v10.416h8v2.084zM20 6.083l-8 5.209-8-5.209z" clipRule="evenodd"/><path fill="currentColor" fillRule="evenodd" d="M13.818 20.818v-2.795l5.023-5a1.24 1.24 0 0 1 .454-.296q.25-.09.5-.09a1.37 1.37 0 0 1 .978.409l.84.84q.182.205.285.455t.102.5-.09.511q-.092.262-.296.466l-5 5zm2.228-1.364h-.864v-.863l2.772-2.75.841.84z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M1.6 14.606a1.51 1.51 0 0 1-1.13-.49A1.64 1.64 0 0 1 0 12.94v-10q0-.688.47-1.177a1.51 1.51 0 0 1 1.13-.49h12.8q.66 0 1.13.49T16 2.939v3.788h-1.6V4.606L8 8.774 1.6 4.606v8.333H8v1.666zM14.4 2.939 8 7.106 1.6 2.939z" clipRule="evenodd"/><path fill="currentColor" fillRule="evenodd" d="M9.454 14.727v-2.235l4.019-4.001a1 1 0 0 1 .363-.236q.2-.073.4-.073a1.1 1.1 0 0 1 .782.327l.673.673q.144.163.227.363.082.2.082.4a1.2 1.2 0 0 1-.072.41 1 1 0 0 1-.237.372l-4 4zm1.782-1.09h-.691v-.692l2.219-2.2.673.673z" clipRule="evenodd"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="M4 20.667q-.824 0-1.412-.612A2.05 2.05 0 0 1 2 18.583v-12.5q0-.86.587-1.471A1.9 1.9 0 0 1 4 4h16q.824 0 1.413.612.587.612.587 1.471v4.735h-3.204L12 17.636v3.03zm0-12.5 8 5.208 8-5.208V6.083l-8 5.209-8-5.209z" clipRule="evenodd"/><path fill="currentColor" fillRule="evenodd" d="M13.818 20.818v-2.795l5.023-5a1.24 1.24 0 0 1 .454-.296q.25-.09.5-.09a1.37 1.37 0 0 1 .978.409l.84.84q.182.205.285.455t.102.5-.09.511q-.092.262-.296.466l-5 5zm2.228-1.364h-.864v-.863l2.772-2.75.841.84z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M1.6 14.605a1.5 1.5 0 0 1-1.13-.49A1.64 1.64 0 0 1 0 12.94v-10q0-.688.47-1.177a1.5 1.5 0 0 1 1.13-.49h12.8q.66 0 1.13.49T16 2.94v3.788h-2.564L8 12.181v2.424zm0-10L8 8.772l6.4-4.167V2.94L8 7.105 1.6 2.94z" clipRule="evenodd"/><path fill="currentColor" fillRule="evenodd" d="M9.455 14.727V12.49l4.018-4a1 1 0 0 1 .363-.236q.2-.073.4-.073a1.1 1.1 0 0 1 .782.327l.673.673q.146.164.227.364t.082.4-.073.409a1 1 0 0 1-.236.373l-4 4zm1.78-1.091h-.69v-.691l2.219-2.2.672.673z" clipRule="evenodd"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="M4 20.667q-.824 0-1.412-.612A2.05 2.05 0 0 1 2 18.583v-12.5q0-.86.587-1.471A1.9 1.9 0 0 1 4 4h16q.824 0 1.413.612.587.612.587 1.471v4.735h-2V8.167l-8 5.208-8-5.208v10.416h8v2.084zM20 6.083l-8 5.209-8-5.209z" clipRule="evenodd"/><path fill="var(--icon-information)" fillRule="evenodd" d="M13.818 20.818v-2.795l5.023-5a1.24 1.24 0 0 1 .454-.296q.25-.09.5-.09a1.37 1.37 0 0 1 .978.409l.84.84q.182.205.285.455t.102.5-.09.511q-.092.262-.296.466l-5 5zm2.228-1.364h-.864v-.863l2.772-2.75.841.84z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M1.6 14.606a1.51 1.51 0 0 1-1.13-.49A1.64 1.64 0 0 1 0 12.94v-10q0-.687.47-1.177a1.51 1.51 0 0 1 1.13-.49h12.8q.66 0 1.13.49t.469 1.176v3.788H14.4V4.606L8 8.774 1.6 4.606v8.333H8v1.666zM14.4 2.939 8 7.106 1.6 2.939z" clipRule="evenodd"/><path fill="var(--icon-information)" fillRule="evenodd" d="M9.454 14.727v-2.235l4.019-4.001a1 1 0 0 1 .362-.236q.202-.073.4-.073a1.1 1.1 0 0 1 .783.327l.673.673q.144.163.227.363.081.2.082.4a1.2 1.2 0 0 1-.072.41 1 1 0 0 1-.238.372l-4 4zm1.782-1.09h-.691v-.691l2.218-2.2.672.672z" clipRule="evenodd"/></> }
    }
};

export function EditMail({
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

EditMail.displayName = "EditMail";
