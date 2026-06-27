import Link from "next/link";
import { PackageCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/data/site";

type LogoProps = {
  href?: string;
  tone?: "dark" | "light";
  className?: string;
};

/** Brand mark + wordmark. `tone="light"` is for dark surfaces (footer). */
export function Logo({ href = "#home", tone = "dark", className }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={`${SITE.name} — home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-brand transition-transform duration-200 group-hover:-translate-y-0.5">
        <PackageCheck className="size-5" aria-hidden="true" />
      </span>
      <span
        className={cn(
          "font-heading text-lg font-bold leading-none tracking-tight",
          tone === "light" ? "text-white" : "text-foreground",
        )}
      >
        {SITE.name.split(" ")[0]}
        <span className="text-primary">{SITE.name.split(" ").slice(1).join(" ")}</span>
      </span>
    </Link>
  );
}
