import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sarathi — Sacred reading",
    short_name: "Sarathi",
    description: "A quiet, distraction-free reader for the Bhagavad Gita and other sacred texts.",
    start_url: "/",
    display: "standalone",
    background_color: "#FCFAF5",
    theme_color: "#E07B24",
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
