"use client";

import { SectionIdentity } from "@/components/section-header/section-identity";
import { SectionProgressCard } from "@/components/section-header/section-progress-card";
import { SectionSummary } from "@/components/section-header/section-summary";
import { useProgress } from "@/lib/hooks";
import { chapterVerseIds, countReadVerses, percentRead } from "@/lib/progress";
import type { Chapter } from "@/lib/types";

export function SectionHeader({
  slug,
  chapter,
  sectionLabel,
  sectionNative,
  sectionPlural,
}: {
  slug: string;
  chapter: Chapter;
  sectionLabel: string;
  sectionNative: string;
  sectionPlural: string;
}) {
  const { progress, mounted } = useProgress();
  const ids = chapterVerseIds(slug, chapter);
  const read = mounted ? countReadVerses(ids, progress.read) : 0;
  const percent = percentRead(read, chapter.verseCount);

  return (
    <header data-scripture={slug} className="border-border/70 border-b pb-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <SectionIdentity
          sectionLabel={sectionLabel}
          sectionNative={sectionNative}
          chapter={chapter}
        />
        <SectionProgressCard
          slug={slug}
          chapterNumber={chapter.number}
          verseCount={chapter.verseCount}
          sectionLabel={sectionLabel}
          read={read}
          percent={percent}
        />
      </div>

      <SectionSummary summary={chapter.summary} label={sectionLabel} />

      <div className="mt-7 flex items-center justify-between gap-3">
        <h2 className="font-serif text-lg font-semibold">
          {chapter.verseCount} {sectionPlural.toLowerCase()}
        </h2>
        <span className="text-muted-foreground text-[11px]">Tap a verse to begin reading</span>
      </div>
    </header>
  );
}
