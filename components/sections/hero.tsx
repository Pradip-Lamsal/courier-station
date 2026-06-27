"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Mail, ShieldCheck, Star } from "lucide-react";
import { HERO } from "@/data/site";
import { Container } from "@/components/common/container";
import { AccentText } from "@/components/common/accent-text";
import { ButtonLink } from "@/components/common/button-link";
import { WhatsAppIcon } from "@/components/common/whatsapp-icon";
import { fadeInUp, scaleIn, staggerContainer } from "@/lib/motion";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-hero pt-10 pb-24 md:pt-16 lg:pb-28"
    >
      {/* ambient brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-glow"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Copy */}
          <motion.div
            variants={staggerContainer(0.12, 0.05)}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-foreground"
            >
              <ShieldCheck className="size-4" aria-hidden="true" />
              {HERO.badge}
            </motion.span>

            <motion.h1
              id="hero-heading"
              variants={fadeInUp}
              className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[4rem]"
            >
              {HERO.headlineLead}{" "}
              <AccentText gradient>{HERO.headlineAccent}</AccentText>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {HERO.subcopy}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <ButtonLink
                href={HERO.primaryCta.href}
                className="h-12 gap-2 px-7 text-base shadow-brand"
              >
                <WhatsAppIcon className="size-[18px]" />
                {HERO.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={HERO.secondaryCta.href}
                variant="outline"
                className="h-12 gap-2 px-6 text-base"
              >
                <Mail className="size-4" aria-hidden="true" />
                {HERO.secondaryCta.label}
              </ButtonLink>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-success/60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              {HERO.trustNote}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-8 flex items-center gap-3"
            >
              <div className="flex -space-x-2.5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span
                    key={i}
                    className="size-8 rounded-full bg-gradient-icon-chip ring-2 ring-background"
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-muted-foreground">
                {HERO.trustStrip}
              </p>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="show"
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-card shadow-xl lg:aspect-[5/4]">
              <Image
                src="/images/van-loading.jpg"
                alt="Courier Station rider loading parcels into a delivery van"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            {/* Floating proof card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lg backdrop-blur sm:-left-6"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                <Star className="size-5 fill-star text-star" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight text-foreground">
                  {HERO.proof.rating}
                </p>
                <p className="text-xs text-muted-foreground">
                  {HERO.proof.count}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
