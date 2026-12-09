import { describe, expect, it } from "vitest";
import {
  chapterVerseIds,
  chapterVerseIdsByCount,
  countReadVerses,
  percentRead,
} from "@/lib/progress";
import type { Chapter } from "@/lib/types";

const chapter: Chapter = {
  number: 2,
  slug: "sankhya-yoga",
  name: "सांख्ययोग",
  transliterated: "Sānkhya Yog",
  englishName: "Sankhya Yoga",
  verseCount: 3,
};

describe("reading progress", () => {
  it("creates stable IDs for every verse in a chapter", () => {
    expect(chapterVerseIds("bhagavad-gita", chapter)).toEqual([
      "bhagavad-gita:2.1",
      "bhagavad-gita:2.2",
      "bhagavad-gita:2.3",
    ]);
    expect(chapterVerseIdsByCount("ramcharitmanas", "1", 2)).toEqual([
      "ramcharitmanas:1.1",
      "ramcharitmanas:1.2",
    ]);
  });

  it("counts only completed verses", () => {
    const ids = ["gita:1.1", "gita:1.2", "gita:1.3"];
    expect(countReadVerses(ids, { "gita:1.1": true, "gita:1.3": true })).toBe(2);
    expect(countReadVerses(ids, {})).toBe(0);
  });

  it("rounds percentages and handles empty chapters", () => {
    expect(percentRead(0, 72)).toBe(0);
    expect(percentRead(1, 72)).toBe(1);
    expect(percentRead(36, 72)).toBe(50);
    expect(percentRead(5, 0)).toBe(0);
  });
});
