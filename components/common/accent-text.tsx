import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Highlights a phrase in the brand blue, used inside headings.
 *  `gradient` clips the brand gradient to the text — reserved for the hero's
 *  one signature flourish. */
export function AccentText({
  children,
  gradient = false,
  className,
}: {
  children: ReactNode;
  gradient?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        gradient
          ? "bg-linear-to-r from-primary to-brand-blue-hover bg-clip-text text-transparent"
          : "text-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}
