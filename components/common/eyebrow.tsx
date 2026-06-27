import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small uppercase blue kicker shown above section headings. */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
