import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 16h2v-4.15l1.6 1.55L16 12l-4-4-4 4 1.4 1.4 1.6-1.55zm-4 5q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21zM17 6H7v13h10zM7 6v13z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.11 11.556h1.779v-3.69l1.422 1.38L11.555 8 8 4.444 4.443 8 5.69 9.245 7.11 7.867zM3.555 16q-.733 0-1.256-.521t-.522-1.256V2.667H.889V.889h4.444V0h5.333v.89h4.445v1.777h-.889v11.556q0 .733-.523 1.256t-1.254.52zm8.89-13.333h-8.89v11.556h8.89zm-8.89 0v11.556z"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 16h2v-4.15l1.6 1.55L16 12l-4-4-4 4 1.4 1.4 1.6-1.55zm-4 5q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.11 11.556h1.779v-3.69l1.422 1.38L11.555 8 8 4.444 4.443 8 5.69 9.245 7.11 7.867zM3.555 16q-.733 0-1.256-.521t-.522-1.256V2.667H.889V.889h4.444V0h5.333v.89h4.445v1.777h-.889v11.556q0 .733-.523 1.256t-1.254.52z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 16h2v-4.15l1.6 1.55L16 12l-4-4-4 4 1.4 1.4 1.6-1.55zm-4 5q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21zM17 6H7v13h10zM7 6v13z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.11 11.556h1.779v-3.69l1.422 1.38L11.555 8 8 4.444 4.443 8 5.69 9.245 7.11 7.867zM3.555 16q-.733 0-1.256-.521t-.522-1.256V2.667H.889V.889h4.444V0h5.333v.89h4.445v1.777h-.889v11.556q0 .733-.523 1.256t-1.254.52zm8.89-13.333h-8.89v11.556h8.89zm-8.89 0v11.556z"/></> }
    }
};

export function RestoreFromTrash({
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

RestoreFromTrash.displayName = "RestoreFromTrash";
