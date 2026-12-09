import Link from "next/link";
import { BookOpen } from "lucide-react";
import { ContinueReading } from "@/components/continue-reading";
import { Button } from "@/components/ui/button";

export function HomeHero({ verseCount }: { verseCount: number }) {
  return (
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
          <span>{verseCount} verses</span>
          <span className="bg-muted-foreground/40 size-0.5 rounded-full" />
          <span>Sanskrit · transliteration · translation</span>
        </div>
      </div>
    </section>
  );
}
