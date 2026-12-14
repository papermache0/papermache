"use client";

// A folder, drawn on Lucide's folder (https://lucide.dev, ISC licence) and
// animated on hover like the lucide-animated icons beside it: it lifts a
// little and settles.

import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";

interface FolderIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}

export function FolderIcon({
  onMouseEnter,
  onMouseLeave,
  className,
  size = 28,
  ...props
}: FolderIconProps) {
  const controls = useAnimation();
  return (
    <div
      className={className}
      onMouseEnter={(e) => {
        controls.start("animate");
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        controls.start("normal");
        onMouseLeave?.(e);
      }}
      {...props}
    >
      <motion.svg
        animate={controls}
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        transition={{ duration: 0.5, ease: "easeInOut" }}
        variants={{
          normal: { y: 0 },
          animate: { y: [0, -2, 0] },
        }}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      </motion.svg>
    </div>
  );
}
