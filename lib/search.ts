import Fuse from "fuse.js";
import type { SearchEntry } from "@/lib/types";

export const SEARCH_KEYS = [
  { name: "sanskrit", weight: 0.4 },
  { name: "transliteration", weight: 0.2 },
  { name: "en", weight: 0.24 },
  { name: "hi", weight: 0.14 },
  { name: "reference", weight: 0.35 },
];

export const fuseOptions = {
  keys: SEARCH_KEYS,
  threshold: 0.34,
  ignoreLocation: true,
  minMatchCharLength: 2,
  includeMatches: false,
};

export interface VerseReference {
  chapter: string;
  verse: string;
}

export function parseVerseReference(query: string): VerseReference | null {
  const match = query.trim().match(/^(\d{1,2})\s*[.:]\s*(\d{1,3})$/);
  if (!match) return null;
  return { chapter: match[1], verse: match[2] };
}

export function findDirectMatch(entries: SearchEntry[], reference: VerseReference | null) {
  if (!reference) return null;
  const matchesPath = (entry: SearchEntry) =>
    entry.path[0] === reference.chapter && entry.path[1] === reference.verse;

  return (
    entries.find((entry) => entry.scripture === "bhagavad-gita" && matchesPath(entry)) ??
    entries.find(matchesPath) ??
    null
  );
}

export function searchEntries(entries: SearchEntry[], query: string, limit: number) {
  const clean = query.trim();
  if (clean.length < 2) return [];
  return new Fuse(entries, fuseOptions)
    .search(clean)
    .slice(0, limit)
    .map((result) => result.item);
}
