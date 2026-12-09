import { describe, expect, it } from "vitest";
import {
  composeVerseText,
  parseWordMeanings,
  resolveVerseTranslation,
  splitSanskrit,
  verseReference,
} from "@/lib/verse";
import type { Verse } from "@/lib/types";

describe("verse text helpers", () => {
  it("uses labels before numeric references", () => {
    const verse = {
      id: "gita:2.47",
      path: ["2", "47"],
      type: "shloka",
      chapter: 2,
      verse: 47,
      sanskrit: "",
      original: "",
      translations: {},
    } satisfies Verse;
    expect(verseReference(verse)).toBe("Verse 2.47");
    expect(verseReference({ ...verse, label: "Doha 5" })).toBe("Doha 5");
    expect(verseReference({ ...verse, chapter: undefined, verse: undefined })).toBe("Verse");
  });

  it("falls back between translation languages", () => {
    expect(resolveVerseTranslation({ en: "Action", hi: "कर्म" }, "hi")).toEqual({
      text: "कर्म",
      language: "hi",
      fallback: false,
    });
    expect(resolveVerseTranslation({ en: "Action" }, "hi")).toEqual({
      text: "Action",
      language: "en",
      fallback: true,
    });
    expect(resolveVerseTranslation({}, "en")).toEqual({
      text: "",
      language: null,
      fallback: false,
    });
  });

  it("splits Sanskrit into clean lines and marks speakers", () => {
    expect(splitSanskrit("श्लोक एक\n\n  श्लोक दो  \nश्री भगवानुवाच")).toEqual([
      { text: "श्लोक एक", speaker: false },
      { text: "श्लोक दो", speaker: false },
      { text: "श्री भगवानुवाच", speaker: true },
    ]);
  });

  it("parses word meanings with and without gloss separators", () => {
    expect(parseWordMeanings("karmaṇi—in duties; eva—only; mā—not")).toEqual([
      { word: "karmaṇi", meaning: "in duties" },
      { word: "eva", meaning: "only" },
      { word: "mā", meaning: "not" },
    ]);
    expect(parseWordMeanings("an unglossed phrase")).toEqual([{ meaning: "an unglossed phrase" }]);
    expect(parseWordMeanings(undefined)).toEqual([]);
  });

  it("composes copy text without empty optional blocks", () => {
    const text = composeVerseText({
      sanskrit: "कर्मण्येवाधिकारस्ते",
      translation: "You have the right to action.",
      title: "Bhagavad Gita",
      reference: "Verse 2.47",
    });
    expect(text).toContain("कर्मण्येवाधिकारस्ते");
    expect(text).toContain("You have the right to action.");
    expect(text).toContain("— Bhagavad Gita, Verse 2.47");
    expect(text).not.toContain("\n\n\n\n");
  });
});
