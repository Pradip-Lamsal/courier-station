/** Lucide icon keys used across data-driven sections (kept as strings so
 *  content modules stay serializable across the server/client boundary). */
export type IconName =
  | "Wallet"
  | "Zap"
  | "Truck"
  | "MapPin"
  | "FileText"
  | "Boxes"
  | "CalendarCheck"
  | "PackageCheck"
  | "Navigation"
  | "BadgeCheck"
  | "MessageCircle";

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  /** Display value, e.g. "1.2M+", "98%", "77", "9 yrs". */
  value: string;
  label: string;
}

export interface Service {
  title: string;
  description: string;
  icon: IconName;
  /** Optional highlight stat shown on the featured card. */
  stat?: string;
}

export interface Step {
  title: string;
  description: string;
  icon: IconName;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** 1–5 */
  rating: number;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Carrier {
  name: string;
  /** Public path to the monochrome brand SVG. */
  src: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export type SocialPlatform = "WhatsApp" | "Facebook" | "Instagram" | "LinkedIn";

export interface SocialLink {
  platform: SocialPlatform;
  href: string;
}
