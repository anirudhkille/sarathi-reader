"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { useProgress } from "@/lib/hooks";
import { sectionHref } from "@/lib/routes";
import type { Chapter } from "@/lib/types";
import { cn } from "@/lib/utils";

function verseIds(slug: string, chapter: Chapter) {
  return Array.from(
    { length: chapter.verseCount },
    (_, index) => `${slug}:${chapter.number}.${index + 1}`,
  );
}

export function ChapterGrid({
  slug,
  chapters,
  sectionLabel = "Chapter",
  sectionNative = "अध्याय",
}: {
  slug: string;
  chapters: Chapter[];
  sectionLabel?: string;
  sectionNative?: string;
}) {
  const { progress, mounted } = useProgress();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {chapters.map((chapter) => {
        const ids = verseIds(slug, chapter);
        const read = mounted
          ? ids.reduce((total, id) => total + (progress.read[id] ? 1 : 0), 0)
          : 0;
        const percent = chapter.verseCount ? Math.round((read / chapter.verseCount) * 100) : 0;
        const complete = read === chapter.verseCount && chapter.verseCount > 0;

        return (
          <Link
            key={chapter.number}
            href={sectionHref(slug, chapter.number)}
            data-scripture={slug}
            className="group bg-card relative flex flex-col rounded-xl border p-5 shadow-sm transition-colors duration-300 hover:border-[var(--scripture-accent)]/45 focus-visible:border-[var(--scripture-accent)]"
            aria-label={`${sectionLabel} ${chapter.number}: ${chapter.englishName}, ${chapter.verseCount} verses`}
          >
            <div className="flex items-start justify-between gap-4">
              <span
                className="flex size-12 shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold tabular-nums"
                style={{
                  backgroundColor: "var(--scripture-soft)",
                  color: "var(--scripture-accent)",
                }}
                aria-hidden="true"
              >
                {String(chapter.number).padStart(2, "0")}
              </span>
              {complete ? (
                <span className="bg-primary/10 text-primary flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium">
                  <Check className="size-3" /> Read
                </span>
              ) : (
                <ArrowUpRight className="text-muted-foreground/40 size-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--scripture-accent)]" />
              )}
            </div>

            <div className="mt-5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="verse-label text-muted-foreground">
                  {sectionLabel} {chapter.number}
                </p>
                <span className="font-sanskrit text-muted-foreground text-sm">{sectionNative}</span>
              </div>
              <h3 className="mt-2 font-serif text-lg leading-snug font-semibold tracking-tight">
                {chapter.englishName}
              </h3>
              <p className="text-muted-foreground mt-1 text-sm">{chapter.transliterated}</p>
              <p className="font-sanskrit text-sanskrit mt-3 text-base">{chapter.name}</p>
            </div>

            <div className="mt-auto pt-5">
              <div className="text-muted-foreground flex items-center justify-between text-[11px]">
                <span>
                  {chapter.verseCount} {chapter.verseCount === 1 ? "verse" : "verses"}
                </span>
                <span className="tabular-nums">
                  {mounted ? `${percent}% read` : `${chapter.verseCount} verses`}
                </span>
              </div>
              <div
                className="bg-primary/15 mt-2 h-1 overflow-hidden rounded-full"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={mounted ? percent : 0}
                aria-label={`${read} of ${chapter.verseCount} verses read`}
              >
                <div
                  className={cn("bg-primary h-full rounded-full transition-[width] duration-500")}
                  style={{ width: `${mounted ? percent : 0}%` }}
                />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
