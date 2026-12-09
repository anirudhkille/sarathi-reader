import fs from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";
import { scriptureBySlug } from "@/lib/scriptures";
import type { Chapter, ScriptureLibraryEntry, SearchEntry, Verse } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const PUBLIC_DIR = path.join(process.cwd(), "public");

const jsonCache = new Map<string, unknown>();

function readJson<T>(file: string): T {
  const cached = jsonCache.get(file);
  if (cached) return cached as T;
  const value = JSON.parse(fs.readFileSync(file, "utf8")) as T;
  jsonCache.set(file, value);
  return value;
}

export function getLibrary(): ScriptureLibraryEntry[] {
  return readJson<ScriptureLibraryEntry[]>(path.join(DATA_DIR, "library.json"));
}

export function getScriptureEntry(slug: string) {
  return getLibrary().find((scripture) => scripture.slug === slug);
}

export function getChapters(slug: string): Chapter[] {
  const entry = getScriptureEntry(slug);
  if (!entry) return [];
  return entry.chapters;
}

export function getVerses(slug: string, section: number | string): Verse[] {
  const entry = getScriptureEntry(slug);
  if (!entry) return [];
  if (entry.singlePage) {
    return readJson<Verse[]>(path.join(DATA_DIR, slug, "verses", "all.json"));
  }
  return readJson<Verse[]>(path.join(DATA_DIR, slug, "verses", `${section}.json`));
}

export function getSection(slug: string, section: number | string) {
  return getChapters(slug).find((chapter) => String(chapter.number) === String(section));
}

export function getVerse(slug: string, section: number | string, verse: number | string) {
  return getVerses(slug, section).find((item) => String(item.verse) === String(verse));
}

export function getSiblingVerses(slug: string, section: number | string, verse: number | string) {
  const entry = getScriptureEntry(slug);
  const verses = getVerses(slug, section);
  const index = verses.findIndex((item) => String(item.verse) === String(verse));
  return {
    previous: index > 0 ? verses[index - 1] : null,
    next: index >= 0 && index < verses.length - 1 ? verses[index + 1] : null,
    index,
    total: verses.length,
    singlePage: Boolean(entry?.singlePage),
  };
}

export function getSearchIndex(): SearchEntry[] {
  return readJson<SearchEntry[]>(path.join(PUBLIC_DIR, "search-index.json"));
}

export async function getVerseOfDay() {
  "use cache";
  cacheLife("days");

  const date = new Date();
  const dayNumber = Math.floor(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86_400_000,
  );
  const pool = getSearchIndex().filter(
    (entry) => entry.en.trim().length > 0 || entry.hi.trim().length > 0,
  );
  // A fixed odd multiplier spreads consecutive days across the collection
  // while remaining perfectly deterministic for every visitor.
  const index = Math.abs((dayNumber * 2_654_435_761) >>> 0) % pool.length;
  return { verse: pool[index], dayNumber, date: new Date(dayNumber * 86_400_000) };
}

export function getNeighbouringSections(slug: string, section: number | string) {
  const chapters = getChapters(slug);
  const index = chapters.findIndex((chapter) => String(chapter.number) === String(section));
  return {
    previous: index > 0 ? chapters[index - 1] : null,
    next: index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : null,
  };
}

export function getAllStaticPaths() {
  const paths: { scripture: string; path: string[] }[] = [];

  for (const entry of getLibrary()) {
    if (entry.singlePage) continue;
    for (const chapter of entry.chapters) {
      paths.push({
        scripture: entry.slug,
        path: [String(chapter.number)],
      });
      for (const verse of getVerses(entry.slug, chapter.number)) {
        paths.push({
          scripture: entry.slug,
          path: [String(chapter.number), String(verse.verse)],
        });
      }
    }
  }

  return paths;
}

export function getAllPathsForScripture(slug: string) {
  return getAllStaticPaths().filter((item) => item.scripture === slug);
}

export function getScriptureSlugs() {
  return getLibrary().map((entry) => entry.slug);
}

export function getScriptureMeta(slug: string) {
  return scriptureBySlug.get(slug);
}
