import { Headset, PhoneCall } from "lucide-react";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { AccentText } from "@/components/common/accent-text";
import { ButtonLink } from "@/components/common/button-link";
import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/data/faqs";
import { SITE } from "@/data/site";

export function Faq() {
  return (
    <Section id="faq" aria-labelledby="faq-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-12">
          <div>
            <SectionHeading
              titleId="faq-heading"
              align="left"
              eyebrow="FAQ"
              title={
                <>
                  Frequently asked <AccentText>questions</AccentText>
                </>
              }
            />
            <Reveal className="mt-8">
              <Accordion
                multiple={false}
                defaultValue={["faq-0"]}
                className="rounded-2xl border border-border bg-card px-5 shadow-sm"
              >
                {FAQS.map((faq, i) => (
                  <AccordionItem
                    key={faq.question}
                    value={`faq-${i}`}
                    className="border-border"
                  >
                    <AccordionTrigger className="py-5 text-base font-semibold text-foreground hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-[0.95rem] leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>

          {/* Support card */}
          <Reveal className="lg:sticky lg:top-24 lg:pt-2">
            <div className="flex flex-col rounded-3xl bg-gradient-primary p-8 text-primary-foreground shadow-brand">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
                <Headset className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold">
                Still have questions?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/85">
                Our Kathmandu support team is ready to help with pickups,
                pricing, and COD settlement — every working day.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink
                  href="#contact"
                  className="h-11 bg-white text-primary hover:bg-white/90"
                >
                  Contact our team
                </ButtonLink>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium text-primary-foreground/90 transition-colors hover:text-white"
                >
                  <PhoneCall className="size-4" aria-hidden="true" />
                  {SITE.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
