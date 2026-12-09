import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { ScriptureLibraryEntry, SearchEntry, Verse } from "@/lib/types";

const root = process.cwd();

function readJson<T>(relativePath: string): T {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8")) as T;
}

const library = readJson<ScriptureLibraryEntry[]>("data/library.json");
const gitaChapters = library.find((entry) => entry.slug === "bhagavad-gita")?.chapters ?? [];
const searchIndex = readJson<SearchEntry[]>("data/search-index.json");

function gitaVerses() {
  return gitaChapters.flatMap(
    (chapter) => readJson<Verse[]>(`data/bhagavad-gita/verses/${chapter.number}.json`) as Verse[],
  );
}

describe("generated scripture data", () => {
  it("publishes the four configured scriptures", () => {
    expect(library.map((entry) => entry.slug)).toEqual([
      "bhagavad-gita",
      "ashtavakra-gita",
      "hanuman-chalisa",
      "ramcharitmanas",
    ]);
  });

  it("keeps the canonical Gita chapter counts and 701 verses", () => {
    const counts = Object.fromEntries(
      gitaChapters.map((chapter) => [chapter.number, chapter.verseCount]),
    );
    expect(counts).toEqual({
      1: 47,
      2: 72,
      3: 43,
      4: 42,
      5: 29,
      6: 47,
      7: 30,
      8: 28,
      9: 34,
      10: 42,
      11: 55,
      12: 20,
      13: 35,
      14: 27,
      15: 20,
      16: 24,
      17: 28,
      18: 78,
    });
    expect(gitaVerses()).toHaveLength(701);
  });

  it("stores required fields and unique IDs on every Gita verse", () => {
    const verses = gitaVerses();
    expect(new Set(verses.map((verse) => verse.id)).size).toBe(verses.length);
    for (const verse of verses) {
      expect(verse.id).toMatch(/^bhagavad-gita:\d+\.\d+$/);
      expect(verse.path).toHaveLength(2);
      expect(verse.sanskrit.length).toBeGreaterThan(0);
      expect(verse.transliteration?.length).toBeGreaterThan(0);
      expect(verse.translations.en?.length).toBeGreaterThan(0);
    }
  });

  it("includes the expected 2.47 content and Hindi translation", () => {
    const verse = gitaVerses().find((item) => item.id === "bhagavad-gita:2.47");
    expect(verse?.sanskrit).toContain("कर्मण्येवाधिकारस्ते");
    expect(verse?.wordMeanings).toContain("adhikāraḥ");
    expect(verse?.translations.hi).toContain("कर्म");
  });

  it("counts every text in the generated library", () => {
    const totals = Object.fromEntries(library.map((entry) => [entry.slug, entry.totalVerses]));
    expect(totals).toEqual({
      "bhagavad-gita": 701,
      "ashtavakra-gita": 298,
      "hanuman-chalisa": 43,
      ramcharitmanas: 1074,
    });
    expect(library.find((entry) => entry.slug === "ramcharitmanas")?.chapters).toHaveLength(7);
  });

  it("keeps search entries unique and correctly referenced", () => {
    expect(searchIndex).toHaveLength(2116);
    expect(new Set(searchIndex.map((entry) => entry.id)).size).toBe(searchIndex.length);
    const gitaVerse = searchIndex.find((entry) => entry.id === "bhagavad-gita:2.47");
    expect(gitaVerse?.reference).toBe("Verse 2.47");
    expect(gitaVerse?.scripture).toBe("bhagavad-gita");
  });

  it("keeps chapter numbers aligned with their verse files", () => {
    for (const chapter of gitaChapters) {
      const verses = readJson<Verse[]>(`data/bhagavad-gita/verses/${chapter.number}.json`);
      const numbers = verses.map((verse) => Number(verse.verse));
      expect(verses).toHaveLength(chapter.verseCount);
      expect(numbers).toEqual(Array.from({ length: chapter.verseCount }, (_, index) => index + 1));
    }
  });
});
