"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, PhoneCall } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrolled } from "@/hooks/use-scrolled";
import { NAV_ITEMS, SITE, HERO } from "@/data/site";
import { Logo } from "@/components/common/logo";
import { ButtonLink } from "@/components/common/button-link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";

export function SiteHeader() {
  const scrolled = useScrolled(16);
  const [open, setOpen] = useState(false);

  // Close the mobile menu if the viewport grows to desktop while it's open.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/85 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-background/60 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3.5 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:text-primary"
          >
            <PhoneCall className="size-4" aria-hidden="true" />
            <span className="hidden xl:inline">{SITE.phone}</span>
          </a>
          <ButtonLink href={HERO.primaryCta.href} className="h-11 px-5 text-sm">
            {HERO.primaryCta.label}
          </ButtonLink>
        </div>

        {/* Mobile */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Open menu"
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "size-10 lg:hidden",
            )}
          >
            <Menu className="size-5" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[88%] max-w-sm p-0">
            <SheetHeader className="border-b border-border p-5">
              <SheetTitle className="text-left">
                <Logo href="#home" />
              </SheetTitle>
            </SheetHeader>
            <nav
              aria-label="Mobile"
              className="flex flex-col gap-1 p-4"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3 border-t border-border p-5">
              <ButtonLink
                href={HERO.primaryCta.href}
                onClick={() => setOpen(false)}
                className="h-12 w-full text-base"
              >
                {HERO.primaryCta.label}
              </ButtonLink>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground"
              >
                <PhoneCall className="size-4" aria-hidden="true" />
                {SITE.phone}
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
