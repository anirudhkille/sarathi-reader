import type { MetadataRoute } from "next";
import { paperPalette } from "@/lib/palette";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sarathi Reader",
    short_name: "Sarathi",
    description:
      "A reader for the Bhagavad Gita, Ashtavakra Gita, Hanuman Chalisa and Ramcharitmanas.",
    start_url: "/",
    display: "standalone",
    background_color: paperPalette.background,
    theme_color: paperPalette.primary,
    orientation: "portrait-primary",
    categories: ["books", "education", "lifestyle"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
