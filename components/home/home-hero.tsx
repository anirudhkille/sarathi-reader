import Link from "next/link";
import { ContinueReading } from "@/components/continue-reading";
import { buttonVariants } from "@/components/ui/button";

export function HomeHero({ verseCount }: { verseCount: number }) {
  return (
    <section className="border-border/60 border-b">
      <div className="mx-auto flex max-w-[42.5rem] flex-col items-center px-6 py-16 text-center">
        <span className="font-sanskrit text-accent text-2xl" aria-hidden="true">
          ॐ
        </span>
        <h1 className="mt-6 font-serif text-5xl font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
          Bhagavad Gita
        </h1>
        <p className="font-sanskrit text-sanskrit mt-3 text-2xl">भगवद्गीता</p>
        <p className="text-muted-foreground mt-6 max-w-lg font-serif text-base leading-relaxed sm:text-lg">
          The Bhagavad Gita in Sanskrit, with transliteration and English and Hindi translations.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/bhagavad-gita/1"
            className={buttonVariants({ size: "lg", className: "h-11 px-6" })}
          >
            Read chapter 1
          </Link>
          <ContinueReading />
        </div>

        <p className="text-muted-foreground mt-8 text-xs">18 chapters and {verseCount} verses.</p>
      </div>
    </section>
  );
}
