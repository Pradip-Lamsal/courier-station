import type { Variants, Transition } from "motion/react";

export const EASE = {
  out: [0.16, 1, 0.3, 1] as const,
  outBack: [0.34, 1.4, 0.64, 1] as const,
};
export const DUR = { fast: 0.15, base: 0.25, slow: 0.4 } as const;
export const viewportOnce = { once: true, margin: "0px 0px -15% 0px" } as const;

const enter: Transition = { duration: DUR.base, ease: EASE.out };

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: enter },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: DUR.base, ease: EASE.outBack },
  },
};

export const staggerContainer = (
  stagger = 0.1,
  delayChildren = 0.1,
): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});
