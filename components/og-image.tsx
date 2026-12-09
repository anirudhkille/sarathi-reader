import { paperPalette } from "@/lib/palette";

const {
  background: PAPER,
  foreground: INK,
  muted: MUTED,
  accent: GOLD,
  border: BORDER,
} = paperPalette;

export function OgImage({
  label,
  line,
  subtitle,
  accent,
}: {
  label: string;
  line: string;
  subtitle: string;
  accent: string;
}) {
  return (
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
      <OgBrand />
      <OgCenter label={label} line={line} subtitle={subtitle} accent={accent} />
      <OgFooter />
    </div>
  );
}

function OgBrand() {
  return (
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
      <div style={{ fontSize: 26, fontWeight: 600, color: INK }}>Sarathi</div>
    </div>
  );
}

function OgCenter({
  label,
  line,
  subtitle,
  accent,
}: {
  label: string;
  line: string;
  subtitle: string;
  accent: string;
}) {
  return (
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
          fontSize: 24,
          fontWeight: 500,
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
        <span style={{ width: 74, height: 1, background: GOLD }} />॥
        <span style={{ width: 74, height: 1, background: GOLD }} />
      </div>
      <div style={{ fontSize: 24, color: MUTED, fontStyle: "italic", minHeight: 30 }}>
        {subtitle}
      </div>
    </div>
  );
}

function OgFooter() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: 18,
        color: MUTED,
        borderTop: `1px solid ${BORDER}`,
        paddingTop: 20,
      }}
    >
      <span>Sanskrit and Awadhi reader</span>
      <span>Sarathi</span>
    </div>
  );
}
