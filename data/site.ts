import type { NavItem, FooterColumn, SocialLink } from "@/types";

/** Single source of truth for brand-level constants. */
export const SITE = {
  name: "Courier Station",
  legalName: "Courier Station Pvt. Ltd.",
  tagline: "Delivering What Matters, Across Nepal",
  url: "https://courierstation.com.np",
  about:
    "Courier Station is a Nepal-born domestic courier network built for the way Nepal actually ships — from doorstep pickups in Kathmandu to last-mile delivery in the hills.",
  phone: "+977-1-4567890",
  mobile: "+977-9801234567",
  phoneHref: "tel:+97714567890",
  mobileHref: "tel:+9779801234567",
  whatsapp: "+977 9801234567",
  whatsappHref:
    "https://wa.me/9779801234567?text=Hi%20Courier%20Station%2C%20I%27d%20like%20to%20know%20more%20about%20your%20delivery%20services.",
  email: "hello@courierstation.com.np",
  emailHref: "mailto:hello@courierstation.com.np",
  supportEmail: "support@courierstation.com.np",
  hours: "Sun–Fri: 9:00 AM – 7:00 PM · Sat: 10:00 AM – 4:00 PM",
  address: "Tinkune, Subidha Marg, Kathmandu 44600, Nepal",
  addressShort: "Tinkune, Kathmandu 44600, Nepal",
  addressParts: {
    street: "Tinkune, Subidha Marg",
    locality: "Kathmandu",
    region: "Bagmati",
    postalCode: "44600",
    country: "NP",
  },
  geo: { lat: 27.6786, lng: 85.3492 },
  mapEmbedSrc:
    "https://www.google.com/maps?q=Tinkune,Kathmandu,Nepal&z=15&output=embed",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  badge: "Trusted by 5,000+ Nepali businesses",
  headlineLead: "Delivering What Matters,",
  headlineAccent: "Across Nepal.",
  subcopy:
    "From a doorstep in Kathmandu to a shopfront in Pokhara, Courier Station moves parcels, documents, and Cash-on-Delivery orders to every district — fast, dependable, and handled with care.",
  primaryCta: { label: "Chat on WhatsApp", href: SITE.whatsappHref },
  secondaryCta: { label: "Get in Touch", href: "#contact" },
  trustNote: "Typically replies within 15 minutes, 7 days a week.",
  trustStrip: "Loved by 5,000+ Nepali businesses",
  proof: { rating: "4.9/5 rating", count: "from 2,300+ reviews" },
} as const;

export const CONTACT = {
  headingLead: "Let's get your parcels ",
  headingAccent: "moving",
  eyebrow: "Get in touch",
  subtitle:
    "Message us on WhatsApp for the fastest reply, or drop an email — we'll get right back to you about pickups, coverage, and rates.",
  whatsappCta: "Chat on WhatsApp",
  emailCta: "Email us",
  mapNote:
    "Our main hub is in Tinkune, a 5-minute walk from the Tinkune roundabout on the Koteshwor–airport road. Riders dispatch from here daily.",
} as const;

export const FOOTER = {
  about:
    "Courier Station — Nepal's dependable domestic courier network. Door-to-door delivery and Cash-on-Delivery settlement to all 77 districts.",
  columns: [
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#home" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Our Network", href: "#services" },
        { label: "Careers", href: "#contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Cash-on-Delivery", href: "#services" },
        { label: "Same-Day Delivery", href: "#services" },
        { label: "Door-to-Door Pickup", href: "#services" },
        { label: "Business Logistics", href: "#services" },
      ],
    },
    {
      title: "Get in Touch",
      links: [
        { label: "Chat on WhatsApp", href: SITE.whatsappHref },
        { label: "Email Us", href: SITE.emailHref },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ] satisfies FooterColumn[],
  socialLinks: [
    { platform: "WhatsApp", href: SITE.whatsappHref },
    { platform: "Facebook", href: "https://facebook.com/courierstationnepal" },
    { platform: "Instagram", href: "https://instagram.com/courierstationnepal" },
    { platform: "LinkedIn", href: "https://linkedin.com/company/courierstation" },
  ] satisfies SocialLink[],
  copyright:
    "© 2026 Courier Station Pvt. Ltd. All rights reserved. Registered in Nepal.",
} as const;
