"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Animated icons inside stay still for visitors who prefer reduced motion. */
export function MotionPreference({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
