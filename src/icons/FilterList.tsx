import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="M13.874 8a4.002 4.002 0 0 1-7.748 0L4 7.999a1 1 0 1 1 0-2L6.126 6a4.002 4.002 0 0 1 7.748 0L20 5.999a1 1 0 1 1 0 2zm-2.142 0A2 2 0 0 0 12 7a2 2 0 1 0-4 0 2 2 0 0 0 3.732 1m-1.606 8a4.002 4.002 0 0 1 7.748 0l2.126.001a1 1 0 1 1 0 2L17.874 18a4.002 4.002 0 0 1-7.748 0L4 18.001a1 1 0 1 1 0-2zm2.142 0A2 2 0 0 0 12 17a2 2 0 1 0 4 0 2 2 0 0 0-3.732-1" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M9.666 4.444a3.557 3.557 0 0 1-6.887 0H.889a.889.889 0 0 1 0-1.778h1.89a3.557 3.557 0 0 1 6.887 0h5.445a.889.889 0 0 1 0 1.778zm-1.904 0A1.77 1.77 0 0 0 8 3.556a1.777 1.777 0 1 0-.238.889m-1.428 7.111a3.557 3.557 0 0 1 6.887 0h1.89a.889.889 0 0 1 0 1.778h-1.89a3.557 3.557 0 0 1-6.887 0H.89a.889.889 0 0 1 0-1.778zm1.904 0a1.77 1.77 0 0 0-.238.888 1.777 1.777 0 1 0 .238-.889" clipRule="evenodd"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" fillRule="evenodd" d="M13.874 8a4.002 4.002 0 0 1-7.748 0L4 7.999a1 1 0 1 1 0-2L6.126 6a4.002 4.002 0 0 1 7.748 0L20 5.999a1 1 0 1 1 0 2zm-3.748 8a4.002 4.002 0 0 1 7.748 0l2.126.001a1 1 0 1 1 0 2L17.874 18a4.002 4.002 0 0 1-7.748 0L4 18.001a1 1 0 1 1 0-2z" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" fillRule="evenodd" d="M9.666 4.444a3.557 3.557 0 0 1-6.887 0H.889a.889.889 0 0 1 0-1.778h1.89a3.557 3.557 0 0 1 6.887 0h5.445a.889.889 0 0 1 0 1.778zm-1.904 0A1.77 1.77 0 0 0 8 3.556a1.777 1.777 0 1 0-.238.889m-1.428 7.111a3.557 3.557 0 0 1 6.887 0h1.89a.889.889 0 0 1 0 1.778h-1.89a3.557 3.557 0 0 1-6.887 0H.89a.889.889 0 0 1 0-1.778zm1.904 0a1.77 1.77 0 0 0-.238.888 1.777 1.777 0 1 0 .238-.889" clipRule="evenodd"/><path fill="currentColor" d="M8 3.556a1.777 1.777 0 1 1-3.554.001A1.777 1.777 0 0 1 8 3.556m0 8.888a1.777 1.777 0 1 1 3.554-.001A1.777 1.777 0 0 1 8 12.444"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M12.078 10.418A4 4 0 0 0 13.874 8L20 7.999a1 1 0 1 0 0-2L13.874 6A4 4 0 0 0 10 3h-.008a4.004 4.004 0 0 0-3.876 3L4 5.999a1 1 0 0 0 0 2L6.115 8a4.004 4.004 0 0 0 5.963 2.418M6.115 8a4 4 0 0 1 .002-2h.009a4 4 0 0 1 3.87-3 4.002 4.002 0 0 1 2.082 7.418A4.002 4.002 0 0 1 6.126 8z"/><path fill="var(--icon-information)" fillRule="evenodd" d="M6.126 8a4.002 4.002 0 0 0 5.952 2.418A4.002 4.002 0 0 0 9.996 3a4 4 0 0 0-3.87 3h-.01a4 4 0 0 0 0 2zm5.606 0A2 2 0 0 0 12 7a2 2 0 1 0-4 0 2 2 0 0 0 3.732 1" clipRule="evenodd"/><path fill="currentColor" d="M11.922 13.583a4 4 0 0 0-1.796 2.419H4a1 1 0 0 0 0 2h6.126c.444 1.725 2.01 3 3.874 3h.008a4.004 4.004 0 0 0 3.876-3H20a1 1 0 1 0 0-2h-2.115a4.004 4.004 0 0 0-5.963-2.419m5.963 2.419a4 4 0 0 1-.002 2h-.009a4 4 0 0 1-3.87 3 4.002 4.002 0 0 1-2.082-7.419 4.002 4.002 0 0 1 5.952 2.418z"/><path fill="var(--icon-information)" fillRule="evenodd" d="M17.874 16.002a4.002 4.002 0 0 0-5.952-2.419 4.002 4.002 0 0 0 2.082 7.418 4 4 0 0 0 3.87-3h.01a4 4 0 0 0 0-2zm-5.606 0a2 2 0 0 0-.268 1 2 2 0 1 0 4 0 2 2 0 0 0-3.732-1" clipRule="evenodd"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M8.07 6.594a3.56 3.56 0 0 0 1.596-2.15h5.445a.889.889 0 1 0 0-1.778H9.666A3.56 3.56 0 0 0 6.223 0h-.007a3.56 3.56 0 0 0-3.445 2.666H.89a.889.889 0 0 0 0 1.777l1.88.001a3.56 3.56 0 0 0 5.3 2.15m-5.3-2.15a3.56 3.56 0 0 1 .001-1.778h.009A3.56 3.56 0 0 1 6.22 0a3.557 3.557 0 0 1 1.85 6.594 3.557 3.557 0 0 1-5.29-2.15z"/><path fill="var(--icon-information)" fillRule="evenodd" d="M2.78 4.444a3.557 3.557 0 0 0 5.29 2.15A3.557 3.557 0 0 0 6.22 0a3.56 3.56 0 0 0-3.44 2.666h-.01a3.56 3.56 0 0 0 0 1.778zm4.983 0A1.77 1.77 0 0 0 8 3.555a1.777 1.777 0 1 0-.238.889" clipRule="evenodd"/><path fill="currentColor" d="M7.93 9.406a3.56 3.56 0 0 0-1.595 2.15H.89a.889.889 0 1 0 0 1.778h5.445A3.56 3.56 0 0 0 9.778 16h.007a3.56 3.56 0 0 0 3.445-2.666h1.881a.889.889 0 1 0 0-1.777l-1.88-.001a3.56 3.56 0 0 0-5.3-2.15m5.3 2.15a3.56 3.56 0 0 1 0 1.778h-.008A3.56 3.56 0 0 1 9.782 16 3.557 3.557 0 0 1 7.93 9.406a3.557 3.557 0 0 1 5.29 2.15z"/><path fill="var(--icon-information)" fillRule="evenodd" d="M13.222 11.556a3.557 3.557 0 0 0-5.291-2.15A3.557 3.557 0 0 0 9.78 16a3.56 3.56 0 0 0 3.44-2.666h.009a3.56 3.56 0 0 0 0-1.778zm-4.984 0a1.77 1.77 0 0 0-.237.889 1.777 1.777 0 1 0 .238-.889" clipRule="evenodd"/></> }
    }
};

export function FilterList({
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

FilterList.displayName = "FilterList";
