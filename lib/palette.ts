// Literal color values for contexts that cannot read CSS custom properties:
// browser theme metadata and Open Graph image rendering.
export const paperPalette = {
  background: "#FCFAF5",
  backgroundDark: "#14151F",
  foreground: "#2B2420",
  muted: "#7A6B5D",
  accent: "#D9A93F",
  border: "#E8DFD0",
  primary: "#E07B24",
} as const;

export const scriptureAccentHex: Record<string, string> = {
  "oklch(0.65 0.17 50)": "#E07B24",
  "oklch(0.50 0.12 275)": "#5B5BD6",
  "oklch(0.60 0.20 35)": "#D9482B",
  "oklch(0.50 0.09 200)": "#2D7F8C",
};
