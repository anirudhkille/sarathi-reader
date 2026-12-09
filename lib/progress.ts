import type { Chapter } from "@/lib/types";

export function chapterVerseIds(slug: string, chapter: Chapter) {
  return Array.from(
    { length: chapter.verseCount },
    (_, index) => `${slug}:${chapter.number}.${index + 1}`,
  );
}

export function countReadVerses(ids: string[], read: Record<string, boolean>) {
  return ids.reduce((total, id) => total + (read[id] ? 1 : 0), 0);
}

export function percentRead(read: number, total: number) {
  return total > 0 ? Math.round((read / total) * 100) : 0;
}
