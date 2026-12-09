import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionView } from "@/components/reader/section-view";
import { VerseView } from "@/components/reader/verse-view";
import {
  getAllStaticPaths,
  getChapters,
  getNeighbouringSections,
  getScriptureEntry,
  getSection,
  getVerse,
  getVerses,
} from "@/lib/data";
import { getVerseNavigation } from "@/lib/navigation";
import { firstLine, ogImageUrl } from "@/lib/og";
import { sectionHref, verseHref } from "@/lib/routes";
import { verseReference } from "@/lib/verse";

interface PageProps {
  params: Promise<{ scripture: string; path: string[] }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllStaticPaths();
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

  if (path.length !== 2) return {};
  const chapter = getSection(scripture, path[0]);
  const verse = getVerse(scripture, path[0], path[1]);
  if (!chapter || !verse) return {};
  const translation = verse.translations.en || verse.translations.hi || verse.sanskrit;
  const reference = verseReference(verse);

  return {
    title: `${reference} — ${chapter.englishName}`,
    description: `${entry.title}, ${chapter.englishName}: ${firstLine(translation, 180)}`,
    alternates: { canonical: verseHref(scripture, verse.path) },
    openGraph: {
      title: `${reference} · ${entry.title}`,
      description: firstLine(translation, 180),
      url: verseHref(scripture, verse.path),
      images: [
        {
          url: ogImageUrl({
            label: `${reference} · ${entry.title}`,
            line: firstLine(verse.sanskrit, 130),
            subtitle: chapter.englishName,
            accent: entry.accent,
          }),
          width: 1200,
          height: 630,
          alt: `${reference} in Sanskrit`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${reference} · ${entry.title}`,
      description: firstLine(translation, 180),
    },
  };
}

export default async function ScripturePathPage({ params }: PageProps) {
  const { scripture, path } = await params;
  const entry = getScriptureEntry(scripture);
  if (!entry || entry.singlePage || path.length < 1 || path.length > 2) notFound();

  if (path.length === 1) {
    const chapter = getSection(scripture, path[0]);
    if (!chapter) notFound();
    return (
      <SectionView
        entry={entry}
        chapter={chapter}
        verses={getVerses(scripture, chapter.number)}
        neighbours={getNeighbouringSections(scripture, chapter.number)}
      />
    );
  }

  const chapter = getSection(scripture, path[0]);
  const verse = getVerse(scripture, path[0], path[1]);
  if (!chapter || !verse) notFound();

  return (
    <VerseView
      entry={entry}
      chapter={chapter}
      verse={verse}
      chapters={getChapters(scripture)}
      verses={getVerses(scripture, chapter.number)}
      previous={getVerseNavigation({ slug: scripture, chapter, verse, direction: "previous" })}
      next={getVerseNavigation({ slug: scripture, chapter, verse, direction: "next" })}
    />
  );
}
