"use client";

// Lucide's cloud-check icon (https://lucide.dev, ISC licence), animated in
// the lucide-animated style: on hover, the check redraws itself.
// lucide-animated has no cloud-check of its own.

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";

interface CloudCheckIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}

const CHECK_VARIANTS: Variants = {
  normal: { pathLength: 1, opacity: 1 },
  animate: {
    pathLength: [0, 1],
    opacity: [0, 1],
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export function CloudCheckIcon({
  className,
  size = 28,
  onMouseEnter,
  onMouseLeave,
  ...props
}: CloudCheckIconProps) {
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
        <path d="M5 17.743A7 7 0 1 1 15.71 10h1.79a4.5 4.5 0 0 1 1.5 8.742" />
        <motion.path
          animate={controls}
          d="m17 15-5.5 5.5L9 18"
          initial="normal"
          variants={CHECK_VARIANTS}
        />
      </svg>
    </div>
  );
}
