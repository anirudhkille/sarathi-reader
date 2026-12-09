export function ogImageUrl({
  label,
  line,
  accent,
  subtitle,
}: {
  label: string;
  line: string;
  accent?: string;
  subtitle?: string;
}) {
  const params = new URLSearchParams({ label, line });
  if (accent) params.set("accent", accent);
  if (subtitle) params.set("subtitle", subtitle);
  return `/og?${params.toString()}`;
}

export function firstLine(text: string, max = 150) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}
