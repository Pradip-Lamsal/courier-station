import { Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { AccentText } from "@/components/common/accent-text";
import { Reveal } from "@/components/motion/reveal";
import { SITE, CONTACT } from "@/data/site";

function InfoItem({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <div className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
          {children}
        </div>
      </div>
    </li>
  );
}

export function Contact() {
  return (
    <Section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-surface-tint"
    >
      <Container>
        <SectionHeading
          titleId="contact-heading"
          eyebrow={CONTACT.eyebrow}
          title={
            <>
              {CONTACT.headingLead}
              <AccentText>{CONTACT.headingAccent}</AccentText>
            </>
          }
          subtitle={CONTACT.subtitle}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <address className="not-italic">
              <ul className="flex flex-col gap-4">
                <InfoItem icon={MapPin} label="Visit our hub">
                  {SITE.address}
                </InfoItem>
                <InfoItem icon={PhoneCall} label="Call us">
                  <a href={SITE.phoneHref} className="hover:text-primary">
                    {SITE.phone}
                  </a>{" "}
                  ·{" "}
                  <a href={SITE.mobileHref} className="hover:text-primary">
                    {SITE.mobile}
                  </a>
                </InfoItem>
                <InfoItem icon={Mail} label="Email us">
                  <a href={`mailto:${SITE.email}`} className="hover:text-primary">
                    {SITE.email}
                  </a>
                </InfoItem>
                <InfoItem icon={Clock} label="Working hours">
                  {SITE.hours}
                </InfoItem>
              </ul>
            </address>
            <p className="mt-4 px-1 text-sm leading-relaxed text-muted-foreground">
              {CONTACT.mapNote}
            </p>
          </Reveal>

          <Reveal>
            <div className="h-full min-h-[360px] overflow-hidden rounded-3xl border border-border bg-muted shadow-sm">
              <iframe
                title={`${SITE.name} location — ${SITE.addressShort}`}
                src={SITE.mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full min-h-[360px] border-0"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
