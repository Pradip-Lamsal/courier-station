import { Container } from "@/components/common/container";
import { Reveal } from "@/components/motion/reveal";
import { CARRIERS, TRUSTED_BY_HEADING } from "@/data/carriers";

export function TrustedBy() {
  return (
    <section
      aria-label="Global delivery network"
      className="border-y border-border bg-card py-10 md:py-12"
    >
      <Container>
        <Reveal className="flex flex-col items-center gap-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {TRUSTED_BY_HEADING}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
            {CARRIERS.map((carrier) => (
              <li key={carrier.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={carrier.src}
                  alt={carrier.name}
                  width={96}
                  height={32}
                  loading="lazy"
                  className="h-7 w-auto opacity-70 grayscale transition-opacity duration-200 hover:opacity-100 sm:h-8"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
