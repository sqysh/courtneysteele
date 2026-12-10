"use client";

import { domAnimation, LazyMotion } from "framer-motion";
import { ReactNode } from "react";

// Loads only the animation features we use; components must use `m.*`, not `motion.*`
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
