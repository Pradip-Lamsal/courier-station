"use client";

import { motion } from "motion/react";
import { Container } from "@/components/common/container";
import { STATS } from "@/data/stats";
import { parseStat, useCountUp } from "@/hooks/use-count-up";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import type { Stat } from "@/types";

function StatItem({ stat }: { stat: Stat }) {
  const { num, suffix, decimals } = parseStat(stat.value);
  const { ref, value } = useCountUp(num, decimals);
  return (
    <motion.div
      variants={fadeInUp}
      className="flex flex-col items-center bg-card px-4 py-8 text-center md:py-11"
    >
      <dd className="font-heading text-4xl font-bold leading-none tracking-tight text-foreground tabular-nums sm:text-5xl">
        <span ref={ref}>{value.toFixed(decimals)}</span>
        {suffix}
      </dd>
      <dt className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {stat.label}
      </dt>
    </motion.div>
  );
}

export function StatsRow() {
  return (
    <section aria-label="Courier Station by the numbers" className="relative z-10">
      <Container>
        <div className="relative -mt-16 overflow-hidden rounded-3xl border border-border shadow-xl lg:-mt-20">
          {/* signature route toprule */}
          <span
            aria-hidden="true"
            className="absolute inset-x-8 top-0 z-10 h-[3px] rounded-full bg-gradient-primary"
          />
          <motion.dl
            variants={staggerContainer(0.08, 0.05)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-2 gap-px bg-border md:grid-cols-4"
          >
            {STATS.map((stat) => (
              <StatItem key={stat.label} stat={stat} />
            ))}
          </motion.dl>
        </div>
      </Container>
    </section>
  );
}
