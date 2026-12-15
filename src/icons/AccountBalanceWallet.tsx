import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 19V5zm0 2q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v2.5h-2V5H5v14h14v-2.5h2V19q0 .825-.587 1.413T19 21zm8-4q-.825 0-1.412-.587T11 15V9q0-.825.588-1.412T13 7h7q.825 0 1.413.588T22 9v6q0 .825-.587 1.413T20 17zm7-2V9h-7v6zm-4-1.5q.625 0 1.063-.437T17.5 12t-.437-1.062T16 10.5t-1.062.438T14.5 12t.438 1.063T16 13.5"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M1.684 13.895V2.105zm0 1.684q-.695 0-1.189-.494T0 13.895V2.105Q0 1.41.495.916T1.684.421h11.79q.694 0 1.19.495t.493 1.189V4.21h-1.683V2.105H1.684v11.79h11.79v-2.106h1.683v2.106q0 .695-.493 1.19t-1.19.494zM8.42 12.21q-.694 0-1.19-.495t-.495-1.19V5.474q0-.695.495-1.19t1.19-.494h5.895q.695 0 1.189.494T16 5.474v5.052q0 .695-.495 1.19t-1.189.495zm5.895-1.685V5.474H8.421v5.052zm-3.368-1.263q.526 0 .894-.368T12.21 8t-.37-.894-.893-.37-.895.37T9.684 8t.37.895.894.368"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5h-8q-1.775 0-2.887 1.113T9 9v6q0 1.775 1.113 2.888T13 19h8q0 .825-.587 1.413T19 21zm8-4q-.825 0-1.412-.587T11 15V9q0-.825.588-1.412T13 7h7q.825 0 1.413.588T22 9v6q0 .825-.587 1.413T20 17zm3-3.5q.65 0 1.075-.425T17.5 12t-.425-1.075T16 10.5t-1.075.425T14.5 12t.425 1.075T16 13.5"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M1.684 15.579q-.695 0-1.189-.494T0 13.895V2.105Q0 1.41.495.916T1.684.421h11.79q.694 0 1.19.495t.493 1.189H8.421q-1.495 0-2.431.937t-.938 2.432v5.052q0 1.496.938 2.432t2.431.937h6.736q0 .695-.493 1.19t-1.19.494zM8.42 12.21q-.694 0-1.19-.495t-.495-1.19V5.474q0-.695.495-1.19t1.19-.494h5.895q.695 0 1.189.494T16 5.474v5.052q0 .695-.495 1.19t-1.189.495zm2.527-2.948q.546 0 .905-.357T12.211 8t-.358-.906-.905-.357-.906.357T9.684 8t.358.906.906.357"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 19V5zm0 2q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v2.5h-2V5H5v14h14v-2.5h2V19q0 .825-.587 1.413T19 21zm8-4q-.825 0-1.412-.587T11 15V9q0-.825.588-1.412T13 7h7q.825 0 1.413.588T22 9v6q0 .825-.587 1.413T20 17zm7-2V9h-7v6zm-4-1.5q.625 0 1.063-.437T17.5 12t-.437-1.062T16 10.5t-1.062.438T14.5 12t.438 1.063T16 13.5"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M1.684 13.895V2.105zm0 1.684q-.695 0-1.189-.494T0 13.895V2.105Q0 1.41.495.916T1.684.421h11.79q.694 0 1.19.495t.493 1.189V4.21h-1.683V2.105H1.684v11.79h11.79v-2.106h1.683v2.106q0 .695-.493 1.19t-1.19.494zM8.42 12.21q-.694 0-1.19-.495t-.495-1.19V5.474q0-.695.495-1.19t1.19-.494h5.895q.695 0 1.189.494T16 5.474v5.052q0 .695-.495 1.19t-1.189.495zm5.895-1.685V5.474H8.421v5.052zm-3.368-1.263q.526 0 .894-.368T12.21 8t-.37-.894-.893-.37-.895.37T9.684 8t.37.895.894.368"/></> }
    }
};

export function AccountBalanceWallet({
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

AccountBalanceWallet.displayName = "AccountBalanceWallet";
