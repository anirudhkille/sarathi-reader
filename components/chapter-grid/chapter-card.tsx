import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Chapter } from "@/lib/types";

export function ChapterCard({
  slug,
  chapter,
  sectionLabel,
  sectionNative,
}: {
  slug: string;
  chapter: Chapter;
  sectionLabel: string;
  sectionNative: string;
}) {
  return (
    <Link
      href={`/${slug}/${chapter.number}`}
      prefetch={false}
      data-scripture={slug}
      data-chapter-card
      data-slug={slug}
      data-chapter={chapter.number}
      data-total={chapter.verseCount}
      className="content-auto group bg-card relative flex flex-col rounded-xl border p-5 shadow-sm transition-colors duration-300 hover:border-[var(--scripture-accent)]/45 focus-visible:border-[var(--scripture-accent)]"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold tabular-nums"
          style={{ backgroundColor: "var(--scripture-soft)", color: "var(--scripture-ink)" }}
          aria-hidden="true"
        >
          {String(chapter.number).padStart(2, "0")}
        </span>
        <span
          data-chapter-arrow
          className="text-muted-foreground/40 size-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--scripture-ink)]"
        >
          <ArrowUpRight className="size-4" />
        </span>
        <span
          data-chapter-complete
          hidden
          className="bg-primary/10 text-primary-ink flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
        >
          <Check className="size-3" /> Read
        </span>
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
          <span data-chapter-status className="tabular-nums">
            {chapter.verseCount} verses
          </span>
        </div>
        <progress
          data-chapter-progress
          className="[&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-primary/15 [&::-webkit-progress-value]:bg-primary mt-2 h-1 w-full appearance-none overflow-hidden rounded-full [&::-moz-progress-bar]:rounded-full [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-value]:rounded-full"
          value={0}
          max={100}
          aria-label={`0 of ${chapter.verseCount} verses read`}
        />
      </div>
    </Link>
  );
}
