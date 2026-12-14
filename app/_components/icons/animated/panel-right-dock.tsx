"use client";

// A rounded panel with a slim bar docked on its right, for collapsing a
// right-hand panel. Drawn for papermache in the lucide-animated style: on
// hover, the bar slides towards the edge.

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";

interface PanelRightDockIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}

const BAR_VARIANTS: Variants = {
  normal: { x: 0 },
  animate: {
    x: [0, 1.5, 0],
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

export function PanelRightDockIcon({
  className,
  size = 28,
  onMouseEnter,
  onMouseLeave,
  ...props
}: PanelRightDockIconProps) {
  const controls = useAnimation();
  return (
    <div
      className={className}
      onMouseEnter={(event) => {
        controls.start("animate");
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        controls.start("normal");
        onMouseLeave?.(event);
      }}
      {...props}
    >
      <svg
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect height="18" rx="5" width="18" x="3" y="3" />
        <motion.rect
          animate={controls}
          height="10"
          initial="normal"
          rx="1.5"
          variants={BAR_VARIANTS}
          width="3"
          x="14"
          y="7"
        />
      </svg>
    </div>
  );
}
