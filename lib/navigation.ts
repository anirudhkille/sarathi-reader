import { getChapters, getVerses } from "@/lib/data";
import type { Chapter, Verse, VerseNavigation } from "@/lib/types";
import { verseReference } from "@/lib/verse";

export function getVerseNavigation({
  slug,
  chapter,
  verse,
  direction,
}: {
  slug: string;
  chapter: Chapter;
  verse: Verse;
  direction: "previous" | "next";
}): VerseNavigation | null {
  const verses = getVerses(slug, chapter.number);
  const index = verses.findIndex((item) => item.id === verse.id);
  let adjacent: Verse | null = direction === "previous" ? verses[index - 1] : verses[index + 1];
  let adjacentChapter: Chapter = chapter;

  if (!adjacent) {
    const chapters = getChapters(slug);
    const chapterIndex = chapters.findIndex(
      (item) => String(item.number) === String(chapter.number),
    );
    adjacentChapter = chapters[direction === "previous" ? chapterIndex - 1 : chapterIndex + 1];
    if (!adjacentChapter) return null;
    const adjacentVerses = getVerses(slug, adjacentChapter.number);
    adjacent =
      direction === "previous"
        ? (adjacentVerses[adjacentVerses.length - 1] ?? null)
        : (adjacentVerses[0] ?? null);
  }

  if (!adjacent) return null;
  return {
    href: `/${slug}/${adjacent.path.join("/")}`,
    label: verseReference(adjacent),
    sublabel: adjacentChapter.englishName,
  };
}
