import { describe, expect, it } from "vitest";
import { verseHref, sectionHref, searchHref } from "@/lib/routes";

describe("route helpers", () => {
  it("builds section routes", () => {
    expect(sectionHref("bhagavad-gita", 2)).toBe("/bhagavad-gita/2");
    expect(sectionHref("ramcharitmanas", "bala")).toBe("/ramcharitmanas/bala");
  });

  it("builds verse routes and encodes segments", () => {
    expect(verseHref("bhagavad-gita", ["2", "47"])).toBe("/bhagavad-gita/2/47");
    expect(verseHref("ramcharitmanas", ["1", "2"])).toBe("/ramcharitmanas/1/2");
    expect(verseHref("ashtavakra-gita", ["1", "2 3"])).toBe("/ashtavakra-gita/1/2%203");
  });

  it("links single-page verses to their anchor", () => {
    expect(verseHref("hanuman-chalisa", ["12"], true)).toBe("/hanuman-chalisa#verse-12");
  });

  it("encodes search queries", () => {
    expect(searchHref()).toBe("/search");
    expect(searchHref("कर्म yoga")).toBe("/search?q=%E0%A4%95%E0%A4%B0%E0%A5%8D%E0%A4%AE%20yoga");
  });
});
