"use client";

import { useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

/** Returns true once the page has scrolled past `threshold` pixels.
 *  Initializes from the current scroll position so a deep-linked / refreshed
 *  page (e.g. /#contact) renders the correct header state on the first frame. */
export function useScrolled(threshold = 24) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Defer to the next frame so the initial read isn't a synchronous
    // setState in the effect body (avoids cascading renders).
    const id = requestAnimationFrame(() => setScrolled(scrollY.get() > threshold));
    return () => cancelAnimationFrame(id);
  }, [scrollY, threshold]);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > threshold));
  return scrolled;
}
