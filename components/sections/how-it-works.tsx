"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { AccentText } from "@/components/common/accent-text";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/common/button-link";
import { WhatsAppIcon } from "@/components/common/whatsapp-icon";
import { iconMap } from "@/lib/icons";
import { STEPS } from "@/data/steps";
import { SITE } from "@/data/site";
import { EASE, fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import type { Step } from "@/types";

function StepItem({
  step,
  index,
  isLast,
}: {
  step: Step;
  index: number;
  isLast: boolean;
}) {
  const Icon = iconMap[step.icon];
  return (
    <motion.li
      variants={fadeInUp}
      className="relative flex flex-col items-center text-center"
    >
      <div className="relative z-10">
        <span
          className={cn(
            "flex size-16 items-center justify-center rounded-2xl bg-gradient-primary text-white shadow-brand ring-1 ring-white/10",
            isLast && "ring-2 ring-primary/40",
          )}
        >
          <Icon className="size-7" aria-hidden="true" />
        </span>
        <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full border-2 border-card bg-foreground text-[11px] font-bold text-primary-foreground">
          {index + 1}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
        {step.title}
      </h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
        {step.description}
      </p>
    </motion.li>
  );
}

export function HowItWorks() {
  return (
    <Section id="how-it-works" aria-labelledby="how-it-works-heading">
      <Container>
        <SectionHeading
          titleId="how-it-works-heading"
          eyebrow="How It Works"
          title={
            <>
              Simple steps, <AccentText>safe delivery</AccentText>
            </>
          }
          subtitle="From your first message to a confirmed delivery — here's the route your parcel takes."
        />

        <div className="relative mt-16">
          {/* signature delivery-route spine */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: EASE.out }}
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 origin-left rounded-full bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block"
          />
          <motion.ol
            variants={staggerContainer(0.12, 0.05)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          >
            {STEPS.map((step, i) => (
              <StepItem
                key={step.title}
                step={step}
                index={i}
                isLast={i === STEPS.length - 1}
              />
            ))}
          </motion.ol>
        </div>

        <Reveal className="mt-14 flex justify-center">
          <ButtonLink
            href={SITE.whatsappHref}
            className="h-12 gap-2 px-7 text-base shadow-brand"
          >
            <WhatsAppIcon className="size-[18px]" />
            Start with a message
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
