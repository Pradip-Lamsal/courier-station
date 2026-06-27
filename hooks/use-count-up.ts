"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion, animate } from "motion/react";
import { DUR, EASE } from "@/lib/motion";

/**
 * Splits a display stat into its animatable number and a static suffix.
 *   "1.2M+" -> { num: 1.2, suffix: "M+", decimals: 1 }
 *   "98%"   -> { num: 98,  suffix: "%",  decimals: 0 }
 *   "9 yrs" -> { num: 9,   suffix: " yrs", decimals: 0 }
 *   "77"    -> { num: 77,  suffix: "",   decimals: 0 }
 */
export function parseStat(value: string) {
  const m = value.match(/^([\d.,]+)(.*)$/);
  if (!m) return { num: 0, suffix: value, decimals: 0 };
  const raw = m[1].replace(/,/g, "");
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  return { num: parseFloat(raw), suffix: m[2], decimals };
}

export function useCountUp(target: number, decimals = 0, duration = DUR.slow * 3) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    // Reduced motion: a 0s animation snaps straight to the target via onUpdate
    // (keeps setState inside the callback rather than the effect body).
    const controls = animate(0, target, {
      duration: reduce ? 0 : duration,
      ease: EASE.out,
      onUpdate: (v) => setValue(Number(v.toFixed(decimals))),
    });
    return () => controls.stop();
  }, [inView, reduce, target, decimals, duration]);

  return { ref, value };
}
