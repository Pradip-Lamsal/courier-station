import Link from "next/link";
import { Container } from "@/components/common/container";
import { Logo } from "@/components/common/logo";
import { SITE, FOOTER } from "@/data/site";
import type { SocialPlatform } from "@/types";

const socialIconSrc: Record<SocialPlatform, string> = {
  WhatsApp: "/logos/social/whatsapp.svg",
  Facebook: "/logos/social/facebook.svg",
  Instagram: "/logos/social/instagram.svg",
  LinkedIn: "/logos/social/linkedin.svg",
};

export function SiteFooter() {
  return (
    <footer className="bg-gradient-footer text-footer-foreground">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-4 text-sm leading-relaxed text-footer-muted">
              {FOOTER.about}
            </p>
            <ul className="mt-6 flex items-center gap-3">
              {FOOTER.socialLinks.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    aria-label={social.platform}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-9 items-center justify-center rounded-lg bg-white/5 ring-1 ring-inset ring-white/10 transition-colors hover:bg-primary"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={socialIconSrc[social.platform]}
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 opacity-80"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {FOOTER.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-heading text-sm font-semibold text-white">
                {column.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-footer-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-footer-muted">{FOOTER.copyright}</p>
          <p className="text-xs text-footer-muted">
            {SITE.addressShort} ·{" "}
            <a href={SITE.phoneHref} className="transition-colors hover:text-white">
              {SITE.phone}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
