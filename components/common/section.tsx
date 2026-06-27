import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Semantic <section> wrapper with consistent vertical rhythm and a
 * sticky-header scroll offset. Pass `id` + `aria-labelledby` for a11y.
 */
export function Section({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn("scroll-mt-20 py-16 md:py-20 lg:py-24", className)}
      {...props}
    />
  );
}
