import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 19.425v-6.85L5 9.1v6.85zm2 0 6-3.475V9.1l-6 3.475zm-1-8.575 5.925-3.425L12 4 6.075 7.425zM4 17.7q-.475-.275-.737-.725t-.263-1v-7.95q0-.55.263-1T4 6.3l7-4.025Q11.475 2 12 2t1 .275L20 6.3q.475.275.738.725t.262 1v7.95q0 .55-.262 1T20 17.7l-7 4.025Q12.525 22 12 22t-1-.275zm8-5.7"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.2 13.94V8.46L2.4 5.68v5.48zm1.6 0 4.8-2.78V5.68L8.8 8.46zM8 7.08l4.74-2.74L8 1.6 3.26 4.34zm-6.4 5.48q-.38-.22-.59-.58t-.21-.8V4.82q0-.44.21-.8t.59-.58L7.2.22Q7.58 0 8 0t.8.22l5.6 3.22q.38.22.59.58t.21.8v6.36q0 .44-.21.8t-.59.58l-5.6 3.22Q8.42 16 8 16t-.8-.22zM8 8"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 21.725 4 17.7q-.475-.275-.737-.725t-.263-1v-7.95q0-.55.263-1T4 6.3l7-4.025Q11.475 2 12 2t1 .275L20 6.3q.475.275.738.725t.262 1v7.95q0 .55-.262 1T20 17.7l-7 4.025Q12.525 22 12 22t-1-.275m0-9.15v6.85L12 20l1-.575v-6.85L19 9.1V8.05l-1.075-.625L12 10.85 6.075 7.425 5 8.05V9.1z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="m7.2 15.78-5.6-3.22q-.38-.22-.59-.58t-.21-.8V4.82q0-.44.21-.8t.59-.58L7.2.22Q7.58 0 8 0t.8.22l5.6 3.22q.38.22.59.58t.21.8v6.36q0 .44-.21.8t-.59.58l-5.6 3.22Q8.42 16 8 16t-.8-.22m0-7.32v5.48l.8.46.8-.46V8.46l4.8-2.78v-.84l-.86-.5L8 7.08 3.26 4.34l-.86.5v.84z"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M11 19.425v-6.85L5 9.1v6.85zm2 0 6-3.475V9.1l-6 3.475zm-1-8.575 5.925-3.425L12 4 6.075 7.425zM4 17.7q-.475-.275-.737-.725t-.263-1v-7.95q0-.55.263-1T4 6.3l7-4.025Q11.475 2 12 2t1 .275L20 6.3q.475.275.738.725t.262 1v7.95q0 .55-.262 1T20 17.7l-7 4.025Q12.525 22 12 22t-1-.275zm8-5.7"/><path fill="var(--icon-information)" d="m12 10.85 5.925-3.425L12 4 6.075 7.425Z"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M7.2 13.94V8.46L2.4 5.68v5.48zm1.6 0 4.8-2.78V5.68L8.8 8.46zM8 7.08l4.74-2.74L8 1.6 3.26 4.34zm-6.4 5.48q-.38-.22-.59-.58t-.21-.8V4.82q0-.44.21-.8t.59-.58L7.2.22Q7.58 0 8 0t.8.22l5.6 3.22q.38.22.59.58t.21.8v6.36q0 .44-.21.8t-.59.58l-5.6 3.22Q8.42 16 8 16t-.8-.22zM8 8"/><path fill="var(--icon-information)" d="m8 7.08 4.74-2.74L8 1.6 3.26 4.34Z"/></> }
    }
};

export function DeployedCode({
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

DeployedCode.displayName = "DeployedCode";
