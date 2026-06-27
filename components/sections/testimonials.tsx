"use client";

import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { AccentText } from "@/components/common/accent-text";
import { StarRating } from "@/components/common/star-rating";
import { TESTIMONIALS } from "@/data/testimonials";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import type { Testimonial } from "@/types";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.figure
      variants={fadeInUp}
      className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-7"
    >
      <Quote
        className="absolute right-6 top-6 size-8 text-accent"
        aria-hidden="true"
      />
      <StarRating rating={testimonial.rating} />
      <blockquote className="mt-4 flex-1 text-pretty text-[0.95rem] leading-relaxed text-foreground/85">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-sm font-bold text-primary"
        >
          {initials(testimonial.name)}
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">
            {testimonial.name}
          </span>
          <span className="text-xs text-muted-foreground">
            {testimonial.role}
          </span>
        </span>
      </figcaption>
    </motion.figure>
  );
}

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-surface-tint"
    >
      <Container>
        <SectionHeading
          titleId="testimonials-heading"
          eyebrow="Testimonials"
          title={
            <>
              What our <AccentText>customers say</AccentText>
            </>
          }
          subtitle="Sellers and businesses across Nepal trust Courier Station to deliver — and to settle COD on time."
        />

        <motion.div
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
