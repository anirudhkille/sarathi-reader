import { ChapterPager } from "@/components/chapter-pager";
import { Breadcrumbs } from "@/components/reader/breadcrumbs";
import { ReadingProgress } from "@/components/reading-progress";
import { SectionHeader } from "@/components/section-header";
import { VerseList } from "@/components/verse-list";
import type { Chapter, ScriptureLibraryEntry, Verse } from "@/lib/types";

export function SectionView({
  entry,
  chapter,
  verses,
  neighbours,
}: {
  entry: ScriptureLibraryEntry;
  chapter: Chapter;
  verses: Verse[];
  neighbours: { previous: Chapter | null; next: Chapter | null };
}) {
  return (
    <div data-scripture={entry.slug}>
      <ReadingProgress />
      <div className="mx-auto max-w-[42.5rem] px-5 pt-6 pb-16 sm:px-6 sm:pt-9">
        <Breadcrumbs
          items={[
            { label: "Library", href: "/" },
            { label: entry.title, href: `/${entry.slug}` },
            { label: `${entry.structure.section} ${chapter.number}` },
          ]}
        />
        <div className="mt-7">
          <SectionHeader
            slug={entry.slug}
            chapter={chapter}
            sectionLabel={entry.structure.section}
            sectionNative={entry.structure.sectionNative}
            sectionPlural={entry.structure.versePlural}
          />
        </div>
        <div className="mt-6">
          <VerseList
            slug={entry.slug}
            verses={verses}
            lazyLimit={entry.slug === "ramcharitmanas" ? 24 : undefined}
          />
        </div>
        <ChapterPager
          slug={entry.slug}
          previous={neighbours.previous}
          next={neighbours.next}
          sectionLabel={entry.structure.section}
        />
      </div>
    </div>
  );
}
