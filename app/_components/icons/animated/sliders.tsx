"use client";

// Lucide's sliders-vertical (https://lucide.dev, ISC licence), moving in the
// style of lucide-animated: on hover each slider is tuned to a new level.

import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";

// Each slider's place, and the level of its knob at rest and when tuned.
// The gap in the track is above or below the knob.
const SLIDERS = [
  { x: 4, rest: 14, tuned: 9, gap: -4 },
  { x: 12, rest: 8, tuned: 14, gap: 4 },
  { x: 20, rest: 16, tuned: 11, gap: -4 },
];

export function SlidersIcon({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const controls = useAnimation();
  return (
    <div
      className={className}
      onMouseEnter={() => controls.start("tuned")}
      onMouseLeave={() => controls.start("rest")}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        width={28}
        height={28}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
      >
        {SLIDERS.map(({ x, rest, tuned, gap }) => {
          const path = (level: number) =>
            `M${x} 3V${Math.min(level, level + gap)}M${x} ${Math.max(level, level + gap)}V21M${x - 2} ${level}H${x + 2}`;
          return (
            <motion.path
              key={x}
              initial={false}
              animate={controls}
              d={path(rest)}
              variants={{ rest: { d: path(rest) }, tuned: { d: path(tuned) } }}
              transition={{ type: "spring", stiffness: 160, damping: 17 }}
            />
          );
        })}
      </svg>
    </div>
  );
}
