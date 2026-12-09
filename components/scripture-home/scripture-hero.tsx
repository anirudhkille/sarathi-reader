import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { verseHref } from "@/lib/routes";
import type { ScriptureLibraryEntry, Verse } from "@/lib/types";

export function ScriptureHero({
  entry,
  firstVerse,
}: {
  entry: ScriptureLibraryEntry;
  firstVerse: Verse | null;
}) {
  const isAwadhi = entry.language === "awa";

  return (
    <section className="border-border/60 border-b">
      <div className="mx-auto max-w-6xl px-6 pt-8 pb-16 sm:pt-12">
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
            <p className="verse-label text-[var(--scripture-ink)]">{entry.tradition}</p>
            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl">
              {entry.title}
            </h1>
            <p className="font-sanskrit text-sanskrit mt-2 text-2xl sm:text-3xl">
              {entry.nativeTitle}
            </p>
            <p className="text-muted-foreground mt-4 max-w-2xl font-serif text-base leading-relaxed sm:text-lg">
              {entry.longDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {firstVerse ? (
                <Link
                  href={verseHref(entry.slug, firstVerse.path)}
                  className={buttonVariants({ size: "lg", className: "h-11 px-6" })}
                >
                  <BookOpen className="size-4" />
                  Read verse {firstVerse.path.join(".")}
                </Link>
              ) : null}
              {!entry.singlePage ? (
                <Link
                  href={`#${entry.structure.sectionPlural.toLowerCase()}`}
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "h-11 gap-2 px-6",
                  })}
                >
                  Browse {entry.structure.sectionPlural.toLowerCase()}
                  <ArrowRight className="size-4" />
                </Link>
              ) : null}
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t pt-6 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <Stat value={entry.totalVerses.toLocaleString("en-IN")} label="Verses" />
            <Stat value={String(entry.sectionCount)} label={entry.structure.sectionPlural} />
            <Stat value={entry.author} label={isAwadhi ? "Awadhi" : "Sanskrit"} small />
          </dl>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, small = false }: { value: string; label: string; small?: boolean }) {
  return (
    <div className="flex flex-col-reverse gap-1">
      <dt className="text-muted-foreground text-xs">{label}</dt>
      <dd
        className={small ? "truncate text-sm font-semibold" : "text-xl font-semibold tabular-nums"}
      >
        {value}
      </dd>
    </div>
  );
}
