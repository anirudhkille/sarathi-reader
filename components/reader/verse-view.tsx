import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/reader/breadcrumbs";
import { ReaderContents } from "@/components/reader-contents";
import { ReadingProgress } from "@/components/reading-progress";
import { VerseReader } from "@/components/verse-reader";
import { sectionHref } from "@/lib/routes";
import type { Chapter, ScriptureLibraryEntry, Verse, VerseNavigation } from "@/lib/types";
import { verseReference } from "@/lib/verse";

export function VerseView({
  entry,
  chapter,
  verse,
  chapters,
  verses,
  previous,
  next,
}: {
  entry: ScriptureLibraryEntry;
  chapter: Chapter;
  verse: Verse;
  chapters: Chapter[];
  verses: Verse[];
  previous: VerseNavigation | null;
  next: VerseNavigation | null;
}) {
  return (
    <div data-scripture={entry.slug}>
      <ReadingProgress />
      <div className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-6 sm:pt-9">
        <Breadcrumbs
          items={[
            { label: "Library", href: "/" },
            { label: entry.title, href: `/${entry.slug}` },
            {
              label: `${entry.structure.section} ${chapter.number}`,
              href: sectionHref(entry.slug, chapter.number),
            },
            { label: verseReference(verse) },
          ]}
        />
        <div className="mt-7 grid gap-10 lg:grid-cols-[15rem_minmax(0,42.5rem)] lg:justify-center lg:gap-14">
          <ReaderContents
            slug={entry.slug}
            title={entry.title}
            chapters={chapters}
            verses={verses}
            activeChapter={String(chapter.number)}
            activeVerse={String(verse.verse)}
            sectionLabel={entry.structure.section}
          />
          <div className="min-w-0">
            <VerseSectionHeader entry={entry} chapter={chapter} verse={verse} />
            <VerseReader
              scripture={{
                slug: entry.slug,
                title: entry.title,
                language: entry.language,
                structure: {
                  verse: entry.structure.verse,
                  section: entry.structure.section,
                },
              }}
              chapter={chapter}
              verse={verse}
              previous={previous}
              next={next}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function VerseSectionHeader({
  entry,
  chapter,
  verse,
}: {
  entry: ScriptureLibraryEntry;
  chapter: Chapter;
  verse: Verse;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
      <Link
        href={sectionHref(entry.slug, chapter.number)}
        className="group text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs transition-colors"
      >
        <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
        {entry.structure.section} {chapter.number} · {chapter.englishName}
      </Link>
      <span className="text-muted-foreground text-[11px]">
        {verse.verse} of {chapter.verseCount}
      </span>
    </div>
  );
}
