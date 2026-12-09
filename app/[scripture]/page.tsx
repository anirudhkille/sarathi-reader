import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecitationReader } from "@/components/recitation-reader";
import { ScriptureBrowser } from "@/components/scripture-home/scripture-browser";
import { ScriptureHero } from "@/components/scripture-home/scripture-hero";
import { getLibrary, getScriptureEntry, getVerses } from "@/lib/data";

interface PageProps {
  params: Promise<{ scripture: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getLibrary().map((scripture) => ({ scripture: scripture.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { scripture } = await params;
  const entry = getScriptureEntry(scripture);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: `/${entry.slug}` },
    openGraph: {
      title: `${entry.title} · Sarathi`,
      description: entry.description,
      type: "website",
      url: `/${entry.slug}`,
      images: [
        {
          url: `/og?label=${encodeURIComponent(entry.nativeTitle)}&line=${encodeURIComponent(entry.title)}&accent=${encodeURIComponent(entry.accent)}`,
          width: 1200,
          height: 630,
          alt: entry.title,
        },
      ],
    },
  };
}

export default async function ScriptureHomePage({ params }: PageProps) {
  const { scripture } = await params;
  const entry = getScriptureEntry(scripture);
  if (!entry) notFound();

  const firstChapter = entry.chapters[0];
  const firstVerse = firstChapter ? getVerses(entry.slug, firstChapter.number)[0] : null;

  return (
    <div data-scripture={entry.slug}>
      <ScriptureHero entry={entry} firstVerse={firstVerse ?? null} />
      {entry.singlePage ? (
        <RecitationReader
          slug={entry.slug}
          title={entry.title}
          verses={getVerses(entry.slug, "all")}
        />
      ) : (
        <ScriptureBrowser entry={entry} />
      )}
    </div>
  );
}
