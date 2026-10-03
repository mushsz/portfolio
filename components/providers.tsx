"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

// Loads only the animation features the site uses and honors the OS "reduce motion" setting.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
