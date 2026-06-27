import Link from "next/link";
import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

type ButtonLinkProps = ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants>;

/** A Next.js Link styled as a button. External (http) hrefs — e.g. wa.me —
 *  automatically open in a new tab. */
export function ButtonLink({
  className,
  variant,
  size,
  href,
  target,
  rel,
  ...props
}: ButtonLinkProps) {
  const isExternal = typeof href === "string" && /^https?:/.test(href);
  return (
    <Link
      href={href}
      target={target ?? (isExternal ? "_blank" : undefined)}
      rel={rel ?? (isExternal ? "noopener noreferrer" : undefined)}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
