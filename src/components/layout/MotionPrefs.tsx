"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Turns off Motion animations for visitors who ask their device for reduced motion. */
export default function MotionPrefs({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
