import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ChevronRight, Languages, ScrollText } from "lucide-react";
import { ChapterGrid } from "@/components/chapter-grid";
import { RecitationReader } from "@/components/recitation-reader";
import { Button } from "@/components/ui/button";
import { getLibrary, getScriptureEntry, getVerses } from "@/lib/data";
import { verseHref } from "@/lib/routes";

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
  const firstLine = entry.title;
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
          url: `/og?label=${encodeURIComponent(entry.nativeTitle)}&line=${encodeURIComponent(firstLine)}&accent=${encodeURIComponent(entry.accent)}`,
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

  const isAwadhi = entry.language === "awa";
  const firstChapter = entry.chapters[0];
  const firstVerse = firstChapter ? getVerses(entry.slug, firstChapter.number)[0] : null;

  return (
    <div data-scripture={entry.slug}>
      <section className="scripture-glow border-border/60 border-b">
        <div className="mx-auto max-w-6xl px-6 pt-8 pb-12 sm:pt-10 sm:pb-16">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="text-muted-foreground flex items-center gap-1.5 text-[11px]">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Library
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3" />
              </li>
              <li aria-current="page" className="text-foreground">
                {entry.title}
              </li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1fr_18rem] lg:items-end">
            <div className="max-w-3xl">
              <p className="verse-label text-[var(--scripture-accent)]">{entry.tradition}</p>
              <h1 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl">
                {entry.title}
              </h1>
              <p className="font-sanskrit text-sanskrit mt-2 text-2xl sm:text-3xl">
                {entry.nativeTitle}
              </p>
              <p className="text-muted-foreground mt-5 max-w-2xl font-serif text-base leading-relaxed sm:text-lg">
                {entry.longDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {firstChapter && firstVerse ? (
                  <Button asChild size="lg" className="h-11 gap-2 px-5">
                    <Link href={verseHref(entry.slug, firstVerse.path)}>
                      <BookOpen className="size-4" />
                      Start reading
                    </Link>
                  </Button>
                ) : null}
                {!entry.singlePage ? (
                  <Button asChild variant="outline" size="lg" className="h-11 gap-2 px-5">
                    <Link href={`#${entry.structure.sectionPlural.toLowerCase()}`}>
                      Browse {entry.structure.sectionPlural.toLowerCase()}
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
              <div className="bg-card/70 rounded-xl border p-3.5">
                <p className="text-xl font-semibold tabular-nums">
                  {entry.totalVerses.toLocaleString("en-IN")}
                </p>
                <p className="text-muted-foreground mt-0.5 text-[10px] tracking-wide uppercase">
                  Verses
                </p>
              </div>
              <div className="bg-card/70 rounded-xl border p-3.5">
                <p className="text-xl font-semibold tabular-nums">{entry.sectionCount}</p>
                <p className="text-muted-foreground mt-0.5 text-[10px] tracking-wide uppercase">
                  {entry.structure.sectionPlural}
                </p>
              </div>
              <div className="bg-card/70 rounded-xl border p-3.5">
                <p className="truncate text-sm font-semibold">{entry.author}</p>
                <p className="text-muted-foreground mt-1 text-[10px] tracking-wide uppercase">
                  {isAwadhi ? "Awadhi" : "Sanskrit"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {entry.singlePage ? (
        <RecitationReader
          slug={entry.slug}
          title={entry.title}
          verses={getVerses(entry.slug, "all")}
        />
      ) : (
        <section
          id={entry.structure.sectionPlural.toLowerCase()}
          className="mx-auto max-w-6xl scroll-mt-24 px-6 py-14 sm:py-18"
          aria-labelledby="sections-heading"
        >
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="verse-label text-[var(--scripture-accent)]">
                {entry.structure.sectionNative} · {entry.structure.sectionPlural}
              </p>
              <h2
                id="sections-heading"
                className="mt-2 font-serif text-3xl font-semibold tracking-tight"
              >
                Choose your place
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm text-xs leading-relaxed">
              Progress is saved on this device only. You can begin anywhere and return without
              creating an account.
            </p>
          </div>

          <ChapterGrid
            slug={entry.slug}
            chapters={entry.chapters}
            sectionLabel={entry.structure.section}
            sectionNative={entry.structure.sectionNative}
          />

          {entry.slug === "ramcharitmanas" ? (
            <div className="bg-secondary/30 mt-8 flex items-start gap-3 rounded-xl border border-dashed px-4 py-3.5">
              <Languages className="text-muted-foreground mt-0.5 size-4 shrink-0" />
              <p className="text-muted-foreground text-xs leading-relaxed">
                The Ramcharitmanas is presented in its original Awadhi. The dataset does not yet
                include a complete English or Hindi prose translation, so each doha group is shown
                with its original text.
              </p>
            </div>
          ) : null}

          <div className="bg-card/50 mt-12 flex items-start gap-3 rounded-xl border px-4 py-3.5">
            <ScrollText className="mt-0.5 size-4 shrink-0 text-[var(--scripture-accent)]" />
            <p className="text-muted-foreground text-xs leading-relaxed">
              Source:{" "}
              <a
                href={entry.source.url}
                target="_blank"
                rel="noreferrer"
                className="decoration-border hover:text-foreground underline underline-offset-2"
              >
                {entry.source.label}
              </a>
              . {entry.source.license}. Translation credits appear beneath each verse.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
