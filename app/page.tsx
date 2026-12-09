import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { ChapterGrid } from "@/components/chapter-grid";
import { ContinueReading } from "@/components/continue-reading";
import { ScriptureCard } from "@/components/scripture-card";
import { VerseOfTheDay } from "@/components/verse-of-the-day";
import { Button } from "@/components/ui/button";
import { getLibrary, getVerseOfDay } from "@/lib/data";

export default function HomePage() {
  const library = getLibrary();
  const gita = library.find((entry) => entry.slug === "bhagavad-gita")!;
  const { verse: verseOfDay } = getVerseOfDay();

  return (
    <div>
      <section className="hero-glow border-border/60 relative overflow-hidden border-b">
        <div className="mx-auto flex max-w-[42.5rem] flex-col items-center px-6 pt-16 pb-14 text-center sm:pt-24 sm:pb-20">
          <span className="font-sanskrit text-accent text-2xl" aria-hidden="true">
            ॐ
          </span>
          <p className="verse-label text-muted-foreground mt-5">The song of the Lord</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
            Bhagavad Gita
          </h1>
          <p className="font-sanskrit text-sanskrit mt-3 text-2xl">भगवद्गीता</p>
          <p className="text-muted-foreground mt-6 max-w-lg font-serif text-base leading-relaxed sm:text-lg">
            Eighteen chapters of a conversation that turns fear into clarity. Read slowly, without
            noise, in Sanskrit and translation.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 gap-2 px-6">
              <Link href="/bhagavad-gita/1/1">
                <BookOpen className="size-4" strokeWidth={1.75} />
                Start reading
              </Link>
            </Button>
            <ContinueReading />
          </div>

          <div className="text-muted-foreground mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px]">
            <span>18 chapters</span>
            <span className="bg-muted-foreground/40 size-0.5 rounded-full" />
            <span>701 verses</span>
            <span className="bg-muted-foreground/40 size-0.5 rounded-full" />
            <span>Sanskrit · transliteration · translation</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 sm:py-18" aria-labelledby="daily-heading">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="verse-label text-muted-foreground">A moment of stillness</p>
            <h2
              id="daily-heading"
              className="mt-2 font-serif text-2xl font-semibold tracking-tight"
            >
              Today’s verse
            </h2>
          </div>
          <Sparkles className="text-accent mb-1 size-5" strokeWidth={1.5} />
        </div>
        <VerseOfTheDay entry={verseOfDay} />
      </section>

      <section
        className="border-border/60 bg-secondary/20 border-y"
        aria-labelledby="library-heading"
      >
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <div className="mb-8 max-w-xl">
            <p className="verse-label text-primary">The library</p>
            <h2
              id="library-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              One quiet reader.
              <br />
              Four sacred journeys.
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-relaxed sm:text-base">
              Begin with the Gita, then wander into non-dual inquiry, devotional courage, and the
              story of Rama. Every text keeps your place, preferences and bookmarks.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {library.map((scripture) => (
              <ScriptureCard key={scripture.slug} scripture={scripture} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 sm:py-20" aria-labelledby="chapters-heading">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="verse-label text-primary">The Bhagavad Gita</p>
            <h2
              id="chapters-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              The eighteen chapters
            </h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
              From Arjuna’s despair to Krishna’s final instruction. Choose a chapter, or begin at
              the very first verse.
            </p>
          </div>
          <Link
            href="/bhagavad-gita"
            className="group text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            Explore the Gita
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <ChapterGrid slug={gita.slug} chapters={gita.chapters} />
      </section>
    </div>
  );
}
