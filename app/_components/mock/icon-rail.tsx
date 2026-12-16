"use client";

import { BellIcon } from "../icons/animated/bell";
import { FolderIcon } from "../icons/animated/folder";
import { LayersIcon } from "../icons/animated/layers";
import { SearchIcon } from "../icons/animated/search";
import { SlidersIcon } from "../icons/animated/sliders";
import { Avatar, OrgLogo, people } from "./primitives";

// The icons draw at a fixed pixel size; this makes them fill their box,
// so they scale with the canvas like everything else in the mock.
const icon = "size-5 [&>svg]:size-full";

const items = [
  { label: "Papers", Icon: LayersIcon, active: true },
  // The organisation's shared storage, so a folder rather than a database.
  { label: "Data", Icon: FolderIcon },
  { label: "Notifications", Icon: BellIcon, badge: true },
  { label: "Search", Icon: SearchIcon },
  // The organisation's settings. No gear, which would say Settings: that's
  // the paper's own tab.
  { label: "Manage", Icon: SlidersIcon },
];

/**
 * A collapsed sidebar that sits in the glass frame: the lab's logo at the
 * top, icons below it, the signed-in person at the bottom. Icons animate
 * on hover.
 */
export function IconRail() {
  return (
    <aside className="flex w-14 flex-none flex-col items-center gap-2 pt-3 pb-3">
      <span className="flex size-10 items-center justify-center">
        <OrgLogo size={30} />
      </span>
      {items.map(({ label, Icon, active, badge }) => (
        <span
          key={label}
          className={`relative flex size-10 items-center justify-center rad-10 ${
            active
              ? "bg-[rgb(255_255_255/0.7)] text-fg shadow-[0_1px_2px_rgb(0_0_0/0.06)] dark:bg-[rgb(255_255_255/0.1)]"
              : "text-fg/60"
          }`}
        >
          <Icon className={icon} />
          {badge && (
            <span className="absolute top-2 right-2 size-2 rounded-full bg-tissue-blue" />
          )}
        </span>
      ))}
      <span className="mt-auto">
        <Avatar person={people.mildred} size={30} />
      </span>
    </aside>
  );
}
