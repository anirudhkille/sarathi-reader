import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toDisplayNumber(value: number | string) {
  return String(value).padStart(2, "0");
}

export function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return `${count.toLocaleString("en-IN")} ${count === 1 ? singular : plural}`;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function referenceLabel(
  title: string,
  path: string[],
  structure: { section: string; verse: string },
  singlePage = false,
) {
  if (singlePage) return title;
  if (path.length >= 2) {
    return `${structure.verse} ${path[0]}.${path[1]}`;
  }
  if (path.length === 1) {
    return `${structure.section} ${path[0]}`;
  }
  return title;
}

export function formatLongDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function ordinal(value: number) {
  const suffixes = ["th", "st", "nd", "rd"];
  const remainder = value % 100;
  return `${value}${suffixes[(remainder - 20) % 10] ?? suffixes[remainder] ?? suffixes[0]}`;
}
