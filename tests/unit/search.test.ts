import { describe, expect, it } from "vitest";
import { findDirectMatch, parseVerseReference, searchEntries } from "@/lib/search";
import type { SearchEntry } from "@/lib/types";

function entry(scripture: string, path: string[], en: string): SearchEntry {
  return {
    id: `${scripture}:${path.join(".")}`,
    scripture,
    scriptureTitle: scripture,
    path,
    reference: `Verse ${path.join(".")}`,
    label: "",
    sanskrit: "कर्म",
    transliteration: "karma",
    en,
    hi: "",
    type: "shloka",
  };
}

const entries = [
  entry("ashtavakra-gita", ["2", "47"], "Consciousness is free."),
  entry("bhagavad-gita", ["2", "47"], "You have a right to action."),
  entry("bhagavad-gita", ["2", "48"], "Perform action with balance."),
];

describe("search references", () => {
  it("parses dot and colon verse references", () => {
    expect(parseVerseReference("2.47")).toEqual({ chapter: "2", verse: "47" });
    expect(parseVerseReference(" 12 : 3 ")).toEqual({ chapter: "12", verse: "3" });
    expect(parseVerseReference("2.47.1")).toBeNull();
    expect(parseVerseReference("chapter two")).toBeNull();
  });

  it("prefers a Bhagavad Gita match for ambiguous references", () => {
    expect(findDirectMatch(entries, { chapter: "2", verse: "47" })?.scripture).toBe(
      "bhagavad-gita",
    );
    expect(findDirectMatch(entries, { chapter: "2", verse: "99" })).toBeNull();
  });

  it("searches by translation and ignores one-character queries", () => {
    expect(searchEntries(entries, "balance", 10)).toEqual([entries[2]]);
    expect(searchEntries(entries, "a", 10)).toEqual([]);
  });
});
