import { ChapterCard } from "@/components/chapter-grid/chapter-card";
import { ChapterProgressSync } from "@/components/chapter-grid/chapter-progress-sync";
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
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {chapters.map((chapter) => (
          <ChapterCard
            key={chapter.number}
            slug={slug}
            chapter={chapter}
            sectionLabel={sectionLabel}
            sectionNative={sectionNative}
          />
        ))}
      </div>
      <ChapterProgressSync />
    </>
  );
}
