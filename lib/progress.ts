import type { Chapter } from "@/lib/types";

export function chapterVerseIds(slug: string, chapter: Chapter) {
  return chapterVerseIdsByCount(slug, chapter.number, chapter.verseCount);
}

export function chapterVerseIdsByCount(slug: string, chapter: number | string, verseCount: number) {
  return Array.from({ length: verseCount }, (_, index) => `${slug}:${chapter}.${index + 1}`);
}

export function countReadVerses(ids: string[], read: Record<string, boolean>) {
  return ids.reduce((total, id) => total + (read[id] ? 1 : 0), 0);
}

export function percentRead(read: number, total: number) {
  return total > 0 ? Math.round((read / total) * 100) : 0;
}
