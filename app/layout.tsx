import type { Metadata } from "next";
import { Lexend, Source_Sans_3, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/motion-provider";
import { SITE } from "@/data/site";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
  weight: ["500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Courier Station — Delivering What Matters, Across Nepal",
    template: "%s | Courier Station",
  },
  description:
    "Courier Station is Nepal's reliable domestic courier. Book a pickup, track in transit, and get fast, on-time delivery and Cash-on-Delivery settlement across all 77 districts — 98% on-time, 1.2M+ parcels delivered.",
  keywords: [
    "courier service Nepal",
    "parcel delivery Nepal",
    "cash on delivery Nepal",
    "domestic courier Kathmandu",
    "same day delivery Nepal",
    "COD settlement Nepal",
    "logistics Nepal",
    "package delivery Pokhara",
    "book courier pickup Nepal",
    "Courier Station",
  ],
  authors: [{ name: "Courier Station" }],
  creator: "Courier Station",
  publisher: "Courier Station",
  applicationName: "Courier Station",
  category: "Logistics",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "en_NP",
    url: SITE.url,
    siteName: "Courier Station",
    title: "Courier Station — Delivering What Matters, Across Nepal",
    description:
      "Fast, tracked domestic delivery and Cash-on-Delivery settlement across all 77 districts of Nepal. Book a pickup from your doorstep.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Courier Station — Delivering What Matters, Across Nepal",
    description:
      "Fast, tracked domestic delivery and Cash-on-Delivery settlement across all 77 districts of Nepal.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-NP"
      className={`${lexend.variable} ${sourceSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col font-sans antialiased">
        <a
          href="#main"
          className="sr-only rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
