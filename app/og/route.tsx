import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { OgImage } from "@/components/og-image";

export const runtime = "nodejs";
export const alt = "A verse from the Sarathi sacred reading library";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DEFAULT_ACCENT = "#E07B24";

const ACCENTS: Record<string, string> = {
  "oklch(0.65 0.17 50)": "#E07B24",
  "oklch(0.50 0.12 275)": "#5B5BD6",
  "oklch(0.60 0.20 35)": "#D9482B",
  "oklch(0.50 0.09 200)": "#2D7F8C",
};

let fontPromise: Promise<Buffer> | null = null;

function loadFont() {
  fontPromise ??= fs.readFile(
    path.join(process.cwd(), "assets", "NotoSerifDevanagari-Regular.ttf"),
  );
  return fontPromise;
}

function clip(value: string | null, max: number) {
  const clean = (value ?? "").replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

function resolveAccent(value: string | null) {
  if (!value) return DEFAULT_ACCENT;
  return ACCENTS[value] ?? (/^#[0-9a-f]{3,8}$/i.test(value) ? value : DEFAULT_ACCENT);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const label = clip(searchParams.get("label"), 80) || "Sarathi";
  const line = clip(searchParams.get("line"), 118) || "॥ शान्तिः ॥";
  const subtitle = clip(searchParams.get("subtitle"), 90);
  const accent = resolveAccent(searchParams.get("accent"));
  const font = await loadFont();

  return new ImageResponse(
    <OgImage label={label} line={line} subtitle={subtitle} accent={accent} />,
    {
      ...size,
      fonts: [{ name: "Noto Serif Devanagari", data: font, style: "normal", weight: 400 }],
    },
  );
}
