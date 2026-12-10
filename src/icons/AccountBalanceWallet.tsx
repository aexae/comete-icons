import type { IconProps } from "../types";
import { getIconClass } from "../utils";

const svgData: Record<string, Record<string, { viewBox: string; paths: React.JSX.Element }>> = {
    outlined: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 19V5zm0 2q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v2.5h-2V5H5v14h14v-2.5h2V19q0 .825-.587 1.413T19 21zm8-4q-.825 0-1.412-.587T11 15V9q0-.825.588-1.412T13 7h7q.825 0 1.413.588T22 9v6q0 .825-.587 1.413T20 17zm7-2V9h-7v6zm-4-1.5q.625 0 1.063-.437T17.5 12t-.437-1.062T16 10.5t-1.062.438T14.5 12t.438 1.063T16 13.5"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M3.333 12.667V3.333zm0 1.333q-.55 0-.941-.391T2 12.667V3.333q0-.55.392-.941T3.333 2h9.334q.55 0 .942.392t.391.941V5h-1.333V3.333H3.333v9.334h9.334V11H14v1.667q0 .55-.391.942t-.942.391zm5.334-2.666q-.55 0-.942-.392T7.333 10V6q0-.55.392-.942t.942-.391h4.667q.55 0 .941.391t.392.942v4q0 .55-.392.942t-.941.392zM13.334 10V6H8.667v4zm-2.667-1q.417 0 .708-.291T11.667 8t-.292-.708T10.667 7t-.708.292T9.667 8t.292.709.708.291"/></> }
    },
    filled: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5h-8q-1.775 0-2.887 1.113T9 9v6q0 1.775 1.113 2.888T13 19h8q0 .825-.587 1.413T19 21zm8-4q-.825 0-1.412-.587T11 15V9q0-.825.588-1.412T13 7h7q.825 0 1.413.588T22 9v6q0 .825-.587 1.413T20 17zm3-3.5q.65 0 1.075-.425T17.5 12t-.425-1.075T16 10.5t-1.075.425T14.5 12t.425 1.075T16 13.5"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M3.333 14q-.55 0-.941-.391T2 12.667V3.333q0-.55.392-.941T3.333 2h9.334q.55 0 .942.392t.391.941H8.667q-1.184 0-1.925.742T6 6v4q0 1.184.742 1.925t1.925.742H14q0 .55-.391.942t-.942.391zm5.334-2.666q-.55 0-.942-.392T7.333 10V6q0-.55.392-.942t.942-.391h4.667q.55 0 .941.391t.392.942v4q0 .55-.392.942t-.941.392zm2-2.334q.433 0 .717-.283T11.667 8t-.283-.717T10.667 7t-.717.283T9.667 8t.283.717.717.283"/></> }
    },
    duotone: {
      "default": { viewBox: "0 0 24 24", paths: <><path fill="currentColor" d="M5 19V5zm0 2q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v2.5h-2V5H5v14h14v-2.5h2V19q0 .825-.587 1.413T19 21zm8-4q-.825 0-1.412-.587T11 15V9q0-.825.588-1.412T13 7h7q.825 0 1.413.588T22 9v6q0 .825-.587 1.413T20 17zm7-2V9h-7v6zm-4-1.5q.625 0 1.063-.437T17.5 12t-.437-1.062T16 10.5t-1.062.438T14.5 12t.438 1.063T16 13.5"/></> },
      "none": { viewBox: "0 0 16 16", paths: <><path fill="currentColor" d="M3.333 12.667V3.333zm0 1.333q-.55 0-.941-.391T2 12.667V3.333q0-.55.392-.941T3.333 2h9.334q.55 0 .942.392t.391.941V5h-1.333V3.333H3.333v9.334h9.334V11H14v1.667q0 .55-.391.942t-.942.391zm5.334-2.666q-.55 0-.942-.392T7.333 10V6q0-.55.392-.942t.942-.391h4.667q.55 0 .941.391t.392.942v4q0 .55-.392.942t-.941.392zM13.334 10V6H8.667v4zm-2.667-1q.417 0 .708-.291T11.667 8t-.292-.708T10.667 7t-.708.292T9.667 8t.292.709.708.291"/></> }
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
