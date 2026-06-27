import { SiteHeader } from "@/components/common/header";
import { SiteFooter } from "@/components/common/footer";
import { Hero } from "@/components/sections/hero";
import { StatsRow } from "@/components/sections/stats";
import { TrustedBy } from "@/components/sections/trusted-by";
import { Services } from "@/components/sections/services";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { buildJsonLd } from "@/lib/structured-data";

export default function Home() {
  const jsonLd = buildJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <StatsRow />
        <TrustedBy />
        <Services />
        <HowItWorks />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
