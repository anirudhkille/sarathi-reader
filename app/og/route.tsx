import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "A verse from the Sarathi sacred reading library";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#FCFAF5";
const INK = "#2B2420";
const MUTED = "#7A6B5D";
const GOLD = "#D9A93F";
const DEFAULT_ACCENT = "#E07B24";

const ACCENTS: Record<string, string> = {
  "oklch(0.65 0.17 50)": "#E07B24",
  "oklch(0.50 0.12 275)": "#5B5BD6",
  "oklch(0.60 0.20 35)": "#D9482B",
  "oklch(0.50 0.09 200)": "#2D7F8C",
};

let fontPromise: Promise<Buffer> | null = null;

function loadFont() {
  fontPromise ??= fs.readFile(path.join(process.cwd(), "assets", "NotoSerifDevanagari.ttf"));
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
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: PAPER,
        color: INK,
        padding: "62px 72px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 16%, ${accent}24 0%, transparent 56%)`,
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 999,
            border: `1px solid ${GOLD}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: GOLD,
            fontSize: 30,
          }}
        >
          ॐ
        </div>
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          Sarathi
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: accent,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: "Noto Serif Devanagari",
            fontSize: line.length > 70 ? 46 : 58,
            lineHeight: 1.48,
            maxWidth: 1000,
            color: INK,
          }}
        >
          {line}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: GOLD,
            fontSize: 18,
          }}
        >
          <span style={{ width: 74, height: 1, background: GOLD }} />
          ॥
          <span style={{ width: 74, height: 1, background: GOLD }} />
        </div>
        {subtitle ? (
          <div style={{ fontSize: 24, color: MUTED, fontStyle: "italic" }}>{subtitle}</div>
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 18,
          color: MUTED,
          borderTop: "1px solid #E8DFD0",
          paddingTop: 20,
        }}
      >
        <span>Read slowly. Without noise.</span>
        <span>sarathi</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Noto Serif Devanagari",
          data: font,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
