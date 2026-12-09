import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { ChapterPager } from "@/components/chapter-pager";
import { ReaderContents } from "@/components/reader-contents";
import { ReadingProgress } from "@/components/reading-progress";
import { SectionHeader } from "@/components/section-header";
import { VerseList } from "@/components/verse-list";
import { VerseReader } from "@/components/verse-reader";
import {
  getAllStaticPaths,
  getChapters,
  getNeighbouringSections,
  getScriptureEntry,
  getSection,
  getSiblingVerses,
  getVerse,
  getVerses,
} from "@/lib/data";
import { firstLine, ogImageUrl } from "@/lib/og";
import { sectionHref, verseHref } from "@/lib/routes";
import type { Chapter, Verse } from "@/lib/types";

interface PageProps {
  params: Promise<{ scripture: string; path: string[] }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllStaticPaths();
}

function verseName(verse: Verse) {
  return verse.label ?? `Verse ${verse.verse}`;
}

function navigationFor(
  slug: string,
  chapter: Chapter,
  verse: Verse,
  direction: "previous" | "next",
  chapters: Chapter[],
): { href: string; label: string; sublabel: string } | null {
  const verses = getVerses(slug, chapter.number);
  const index = verses.findIndex((item) => item.id === verse.id);
  let adjacent: Verse | null = direction === "previous" ? verses[index - 1] : verses[index + 1];
  let adjacentChapter: Chapter = chapter;

  if (!adjacent) {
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
    href: verseHref(slug, adjacent.path),
    label: verseName(adjacent),
    sublabel: adjacentChapter.englishName,
  };
}

function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-[11px]">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            {index > 0 ? (
              <ChevronRight className="text-muted-foreground/50 size-3" aria-hidden="true" />
            ) : null}
            {item.href ? (
              <Link href={item.href} className="hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { scripture, path } = await params;
  const entry = getScriptureEntry(scripture);
  if (!entry) return {};

  if (path.length === 1) {
    const chapter = getSection(scripture, path[0]);
    if (!chapter) return {};
    return {
      title: `${entry.structure.section} ${chapter.number}: ${chapter.englishName}`,
      description: chapter.summary ?? entry.description,
      alternates: { canonical: sectionHref(scripture, chapter.number) },
      openGraph: {
        title: `${chapter.englishName} · ${entry.title}`,
        description: chapter.summary ?? entry.description,
        url: sectionHref(scripture, chapter.number),
        images: [
          {
            url: ogImageUrl({
              label: `${entry.structure.section} ${chapter.number} · ${entry.title}`,
              line: chapter.name,
              subtitle: chapter.englishName,
              accent: entry.accent,
            }),
            width: 1200,
            height: 630,
            alt: chapter.englishName,
          },
        ],
      },
    };
  }

  if (path.length === 2) {
    const chapter = getSection(scripture, path[0]);
    const verse = getVerse(scripture, path[0], path[1]);
    if (!chapter || !verse) return {};
    const translation = verse.translations.en || verse.translations.hi || verse.sanskrit;
    return {
      title: `${verseName(verse)} — ${chapter.englishName}`,
      description: `${entry.title}, ${chapter.englishName}: ${firstLine(translation, 180)}`,
      alternates: { canonical: verseHref(scripture, verse.path) },
      openGraph: {
        title: `${verseName(verse)} · ${entry.title}`,
        description: firstLine(translation, 180),
        url: verseHref(scripture, verse.path),
        images: [
          {
            url: ogImageUrl({
              label: `${verseName(verse)} · ${entry.title}`,
              line: firstLine(verse.sanskrit, 130),
              subtitle: chapter.englishName,
              accent: entry.accent,
            }),
            width: 1200,
            height: 630,
            alt: `${verseName(verse)} in Sanskrit`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${verseName(verse)} · ${entry.title}`,
        description: firstLine(translation, 180),
      },
    };
  }

  return {};
}

export default async function ScripturePathPage({ params }: PageProps) {
  const { scripture, path } = await params;
  const entry = getScriptureEntry(scripture);
  if (!entry || entry.singlePage || path.length < 1 || path.length > 2) {
    notFound();
  }

  if (path.length === 1) {
    const chapter = getSection(scripture, path[0]);
    if (!chapter) notFound();
    const verses = getVerses(scripture, chapter.number);
    const neighbours = getNeighbouringSections(scripture, chapter.number);

    return (
      <div data-scripture={scripture}>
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
              slug={scripture}
              chapter={chapter}
              sectionLabel={entry.structure.section}
              sectionNative={entry.structure.sectionNative}
              sectionPlural={entry.structure.versePlural}
            />
          </div>
          <div className="mt-6">
            <VerseList
              slug={scripture}
              verses={verses}
              lazyLimit={scripture === "ramcharitmanas" ? 24 : undefined}
            />
          </div>
          <ChapterPager
            slug={scripture}
            previous={neighbours.previous}
            next={neighbours.next}
            sectionLabel={entry.structure.section}
          />
        </div>
      </div>
    );
  }

  const chapter = getSection(scripture, path[0]);
  const verse = getVerse(scripture, path[0], path[1]);
  if (!chapter || !verse) notFound();

  const chapters = getChapters(scripture);
  const verses = getVerses(scripture, chapter.number);
  const previous = navigationFor(scripture, chapter, verse, "previous", chapters);
  const next = navigationFor(scripture, chapter, verse, "next", chapters);

  return (
    <div data-scripture={scripture}>
      <ReadingProgress />
      <div className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-6 sm:pt-9">
        <Breadcrumbs
          items={[
            { label: "Library", href: "/" },
            { label: entry.title, href: `/${entry.slug}` },
            {
              label: `${entry.structure.section} ${chapter.number}`,
              href: sectionHref(scripture, chapter.number),
            },
            { label: verseName(verse) },
          ]}
        />

        <div className="mt-7 grid gap-10 lg:grid-cols-[15rem_minmax(0,42.5rem)] lg:justify-center lg:gap-14">
          <ReaderContents
            slug={scripture}
            title={entry.title}
            chapters={chapters}
            verses={verses}
            activeChapter={String(chapter.number)}
            activeVerse={String(verse.verse)}
            sectionLabel={entry.structure.section}
          />

          <div className="min-w-0">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={sectionHref(scripture, chapter.number)}
                className="group text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs transition-colors"
              >
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                {entry.structure.section} {chapter.number} · {chapter.englishName}
              </Link>
              <span className="text-muted-foreground text-[11px]">
                {verse.verse} of {chapter.verseCount}
              </span>
            </div>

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
