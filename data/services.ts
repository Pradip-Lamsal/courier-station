import type { Service } from "@/types";

export const SERVICES: Service[] = [
  {
    title: "Cash-on-Delivery (COD)",
    description:
      "Our flagship service for online sellers. Your customers pay when they receive their order — we collect the cash on your behalf and remit it straight to your bank or mobile wallet, every cycle, without chasing.",
    icon: "Wallet",
    stat: "COD settled in 3 days",
  },
  {
    title: "Same-Day & Next-Day Delivery",
    description:
      "Pickup before noon and we deliver the same day across Kathmandu Valley, or next working day to Pokhara, Chitwan, Biratnagar, and other major cities.",
    icon: "Zap",
  },
  {
    title: "Door-to-Door Pickup",
    description:
      "No counters, no queues. Our rider collects your parcel from your home, shop, or warehouse at a time that suits you, anywhere in the valley.",
    icon: "Truck",
  },
  {
    title: "Nationwide Parcel Delivery",
    description:
      "Reach all 77 districts, including remote hill and mountain wards, through our trusted sub-agent network. If it's in Nepal, we deliver there.",
    icon: "MapPin",
  },
  {
    title: "Document & Express Courier",
    description:
      "Send contracts, certificates, cheques, and time-sensitive documents securely with priority handling and confirmed proof of delivery.",
    icon: "FileText",
  },
  {
    title: "Business & Bulk Logistics",
    description:
      "Scheduled pickups, bulk dispatch, and dedicated account support for e-commerce stores and enterprises shipping at volume across the country.",
    icon: "Boxes",
  },
];
