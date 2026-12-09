import { describe, expect, it } from "vitest";
import { filterBookmarks } from "@/lib/bookmarks";
import type { Bookmark } from "@/lib/types";

const bookmarks: Bookmark[] = [
  {
    id: "bhagavad-gita:2.47",
    scripture: "bhagavad-gita",
    path: ["2", "47"],
    title: "Verse 2.47",
    reference: "Verse 2.47",
    sanskrit: "कर्मण्येवाधिकारस्ते",
    translation: "You have a right to action.",
    note: "Act without clinging.",
    createdAt: 1,
  },
  {
    id: "hanuman-chalisa:1",
    scripture: "hanuman-chalisa",
    path: ["1"],
    title: "Doha 1",
    reference: "Doha 1",
    sanskrit: "श्रीरामचरितमानस",
    translation: "Victory to Hanuman.",
    createdAt: 2,
  },
];

describe("bookmark filtering", () => {
  it("returns everything with the all filter and no query", () => {
    expect(filterBookmarks(bookmarks, "all", "")).toHaveLength(2);
  });

  it("filters by scripture", () => {
    expect(filterBookmarks(bookmarks, "hanuman-chalisa", "")).toEqual([bookmarks[1]]);
  });

  it("matches case-insensitive text across notes and translations", () => {
    expect(filterBookmarks(bookmarks, "all", "CLINGING")).toEqual([bookmarks[0]]);
    expect(filterBookmarks(bookmarks, "all", "victory")).toEqual([bookmarks[1]]);
    expect(filterBookmarks(bookmarks, "bhagavad-gita", "victory")).toEqual([]);
  });
});
