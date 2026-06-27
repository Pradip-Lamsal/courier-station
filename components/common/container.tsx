import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

/** Centered page container with consistent gutters and max-width. */
export function Container({ as: Comp = "div", className, children }: ContainerProps) {
  return (
    <Comp className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8", className)}>
      {children}
    </Comp>
  );
}
