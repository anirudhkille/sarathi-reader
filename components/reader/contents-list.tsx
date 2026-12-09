import Link from "next/link";
import { sectionHref, verseHref } from "@/lib/routes";
import type { Chapter, Verse } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ContentsList({
  slug,
  title,
  chapters,
  verses,
  activeChapter,
  activeVerse,
  sectionLabel,
}: {
  slug: string;
  title: string;
  chapters: Chapter[];
  verses: Verse[];
  activeChapter: string;
  activeVerse: string;
  sectionLabel: string;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="verse-label text-[var(--scripture-ink)]">Contents</p>
        <p className="mt-1.5 font-serif text-base font-semibold">{title}</p>
      </div>

      <nav aria-label={`${sectionLabel} list`}>
        <p className="text-muted-foreground mb-2 text-[10px] font-semibold tracking-[0.13em] uppercase">
          {sectionLabel}s
        </p>
        <ol className="space-y-0.5">
          {chapters.map((chapter) => {
            const active = String(chapter.number) === activeChapter;
            return (
              <li key={chapter.number}>
                <Link
                  href={sectionHref(slug, chapter.number)}
                  prefetch={false}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors",
                    active
                      ? "bg-[var(--scripture-soft)] font-medium text-[var(--scripture-ink)]"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <span className="w-4 shrink-0 font-mono text-[10px] tabular-nums">
                    {chapter.number}
                  </span>
                  <span className="truncate">{chapter.transliterated || chapter.englishName}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      <nav aria-label="Verse list">
        <p className="text-muted-foreground mb-2 text-[10px] font-semibold tracking-[0.13em] uppercase">
          Verses
        </p>
        <div className="grid grid-cols-5 gap-1">
          {verses.map((verse) => {
            const active = String(verse.verse) === activeVerse;
            return (
              <Link
                key={verse.id}
                href={verseHref(slug, verse.path)}
                prefetch={false}
                aria-current={active ? "page" : undefined}
                aria-label={`Verse ${verse.verse}`}
                className={cn(
                  "flex h-8 items-center justify-center rounded-md font-mono text-[11px] tabular-nums transition-colors",
                  active
                    ? "bg-[var(--scripture-soft)] font-semibold text-[var(--scripture-ink)]"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {verse.verse}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
