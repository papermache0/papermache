import type { ReactNode, Ref } from "react";
import { TitleBar, Tabs } from "./app-window";
import { IconRail } from "./icon-rail";
import { MockCanvas } from "./primitives";

/** A still of the app at its full 16:10. */
export function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="relative aspect-[1440/900] overflow-hidden bg-surface">
      <MockCanvas width={1440} height={900}>
        {children}
      </MockCanvas>
    </div>
  );
}

/**
 * The app itself, open on one of the paper's tabs: the sidebar, the
 * header and tabs, then the tab's page. `worldRef` and `overlay` let an
 * animated scene find things in it and draw its pointer over it.
 */
export function AppWorld({
  tab,
  worldRef,
  overlay,
  children,
}: {
  tab: string;
  worldRef?: Ref<HTMLDivElement>;
  overlay?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div ref={worldRef} className="absolute inset-0 flex bg-fg/4 py-1.5 pr-1.5">
      <IconRail />
      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rad-14 bg-surface">
        <TitleBar scratchpad />
        <Tabs current={tab} />
        {children}
      </div>
      {overlay}
    </div>
  );
}
