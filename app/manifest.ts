import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description:
      "Nepal's reliable domestic courier — door-to-door delivery and Cash-on-Delivery settlement across all 77 districts.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0048f0",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
