"use client";

import { ChapterCard } from "@/components/chapter-grid/chapter-card";
import { useProgress } from "@/lib/hooks";
import { chapterVerseIds, countReadVerses, percentRead } from "@/lib/progress";
import type { Chapter } from "@/lib/types";

export function ChapterGrid({
  slug,
  chapters,
  sectionLabel = "Chapter",
  sectionNative = "अध्याय",
}: {
  slug: string;
  chapters: Chapter[];
  sectionLabel?: string;
  sectionNative?: string;
}) {
  const { progress, mounted } = useProgress();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {chapters.map((chapter) => {
        const ids = chapterVerseIds(slug, chapter);
        const read = mounted ? countReadVerses(ids, progress.read) : 0;
        return (
          <ChapterCard
            key={chapter.number}
            slug={slug}
            chapter={chapter}
            sectionLabel={sectionLabel}
            sectionNative={sectionNative}
            read={read}
            percent={percentRead(read, chapter.verseCount)}
            mounted={mounted}
          />
        );
      })}
    </div>
  );
}
