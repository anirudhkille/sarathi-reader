import { ImageResponse } from "next/og";
import { OgImage } from "@/components/og-image";
import { loadOgFont } from "@/lib/og-font";

export const alt =
  "Sarathi Reader: Bhagavad Gita, Ashtavakra Gita, Hanuman Chalisa and Ramcharitmanas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const font = await loadOgFont();

  return new ImageResponse(
    <OgImage
      label="Sarathi Reader"
      line="भगवद्गीता"
      subtitle="Sanskrit and Awadhi scriptures with translation and word meanings."
      accent="#E07B24"
    />,
    {
      ...size,
      fonts: [{ name: "Noto Serif Devanagari", data: font, style: "normal", weight: 400 }],
    },
  );
}
