"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { AccentText } from "@/components/common/accent-text";
import { Reveal } from "@/components/motion/reveal";
import { iconMap } from "@/lib/icons";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import type { Service } from "@/types";

function ServiceCard({
  service,
  featured,
}: {
  service: Service;
  featured?: boolean;
}) {
  const Icon = iconMap[service.icon];
  return (
    <motion.li
      variants={fadeInUp}
      className={cn(
        "group relative flex flex-col rounded-3xl border border-border/60 bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        featured &&
          "bg-gradient-blue-tint sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:p-8",
      )}
    >
      <span
        className={cn(
          "flex items-center justify-center rounded-2xl text-primary ring-1 ring-inset ring-primary/10 transition-all duration-300",
          featured
            ? "size-16 bg-card group-hover:bg-gradient-primary group-hover:text-white group-hover:ring-transparent"
            : "size-12 bg-gradient-icon-chip group-hover:scale-105",
        )}
      >
        <Icon className={featured ? "size-8" : "size-6"} aria-hidden="true" />
      </span>
      <h3
        className={cn(
          "mt-5 font-semibold tracking-tight text-foreground",
          featured ? "text-2xl" : "text-lg",
        )}
      >
        {service.title}
      </h3>
      <p
        className={cn(
          "mt-2 text-sm leading-relaxed text-muted-foreground",
          featured && "max-w-md text-[0.95rem]",
        )}
      >
        {service.description}
      </p>
      {featured && service.stat ? (
        <p className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-primary">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          {service.stat}
        </p>
      ) : null}
    </motion.li>
  );
}

export function Services() {
  return (
    <Section
      id="services"
      aria-labelledby="services-heading"
      className="bg-surface-tint"
    >
      <Container>
        <SectionHeading
          titleId="services-heading"
          eyebrow="Our Services"
          title={
            <>
              Reliable solutions for{" "}
              <AccentText>every delivery need</AccentText>
            </>
          }
          subtitle="From Cash-on-Delivery to nationwide reach, every service is built around how Nepal actually ships."
        />

        <motion.ul
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-3 lg:gap-7"
        >
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} featured={i === 0} />
          ))}
        </motion.ul>

        <Reveal className="mt-10 text-center">
          <p className="text-sm text-muted-foreground">
            Need something custom?{" "}
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              Chat with us on WhatsApp →
            </a>
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
