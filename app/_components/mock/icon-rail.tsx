"use client";

import { MotionConfig } from "motion/react";
import { BellIcon } from "../icons/animated/bell";
import { DatabaseBackupIcon } from "../icons/animated/database-backup";
import { HomeIcon } from "../icons/animated/home";
import { LayersIcon } from "../icons/animated/layers";
import { SearchIcon } from "../icons/animated/search";
import { SettingsIcon } from "../icons/animated/settings";
import { Avatar, people } from "./primitives";

// The icons draw at a fixed pixel size; this makes them fill their box,
// so they scale with the canvas like everything else in the mock.
const icon = "size-5 [&>svg]:size-full";

const items = [
  { label: "Home", Icon: HomeIcon },
  { label: "Papers", Icon: LayersIcon, active: true },
  { label: "Data", Icon: DatabaseBackupIcon },
  { label: "Notifications", Icon: BellIcon, badge: true },
  { label: "Search", Icon: SearchIcon },
  { label: "Settings", Icon: SettingsIcon },
];

/**
 * A collapsed sidebar that sits in the glass frame: icons only, the
 * signed-in person at the bottom. Icons animate on hover, unless the
 * visitor prefers reduced motion.
 */
export function IconRail() {
  return (
    <MotionConfig reducedMotion="user">
      <aside className="flex w-14 flex-none flex-col items-center gap-2 pt-3 pb-3">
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
          <Avatar person={people.amara} size={30} />
        </span>
      </aside>
    </MotionConfig>
  );
}
