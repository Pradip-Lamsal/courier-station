"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { fadeInUp, viewportOnce } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  /** Animation variant to use. Defaults to fadeInUp. */
  variants?: Variants;
  /** Motion element tag to render. Defaults to "div". */
  as?: "div" | "section" | "ul" | "li" | "span" | "p";
  className?: string;
  /** Optional entrance delay in seconds. */
  delay?: number;
};

/**
 * Scroll-triggered reveal wrapper. Animates once when it enters the viewport
 * and snaps straight to the final state when the user prefers reduced motion.
 */
export function Reveal({
  children,
  variants = fadeInUp,
  as = "div",
  className,
  delay,
}: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={variants}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={viewportOnce}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </Comp>
  );
}
