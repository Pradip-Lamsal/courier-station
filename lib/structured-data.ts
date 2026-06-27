import { SITE, FOOTER } from "@/data/site";
import { FAQS } from "@/data/faqs";

/**
 * schema.org @graph for the single-page site. Built from the same content
 * modules the page renders, so structured data never diverges from visible text.
 */
export function buildJsonLd() {
  const { url } = SITE;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MovingCompany", "LocalBusiness"],
        "@id": `${url}/#business`,
        name: SITE.name,
        legalName: SITE.legalName,
        url,
        logo: `${url}/icon.svg`,
        image: `${url}/opengraph-image`,
        slogan: SITE.tagline,
        description: SITE.about,
        telephone: SITE.phone,
        email: SITE.email,
        priceRange: "$$",
        currenciesAccepted: "NPR",
        paymentAccepted: "Cash, eSewa, Khalti, Bank Transfer",
        areaServed: { "@type": "Country", name: "Nepal" },
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.addressParts.street,
          addressLocality: SITE.addressParts.locality,
          addressRegion: SITE.addressParts.region,
          postalCode: SITE.addressParts.postalCode,
          addressCountry: SITE.addressParts.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE.geo.lat,
          longitude: SITE.geo.lng,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "10:00",
            closes: "16:00",
          },
        ],
        sameAs: FOOTER.socialLinks
          .filter((s) => s.href.startsWith("http"))
          .map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: SITE.name,
        inLanguage: "en-NP",
        publisher: { "@id": `${url}/#business` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${url}/#services` },
          { "@type": "ListItem", position: 3, name: "How It Works", item: `${url}/#how-it-works` },
          { "@type": "ListItem", position: 4, name: "Contact", item: `${url}/#contact` },
        ],
      },
    ],
  };
}
