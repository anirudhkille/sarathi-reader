"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, ChevronRight } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/lib/hooks";
import { sectionHref } from "@/lib/routes";
import type { Chapter } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SectionHeader({
  slug,
  chapter,
  sectionLabel,
  sectionNative,
  sectionPlural,
}: {
  slug: string;
  chapter: Chapter;
  sectionLabel: string;
  sectionNative: string;
  sectionPlural: string;
}) {
  const [summaryOpen, setSummaryOpen] = React.useState(false);
  const { progress, mounted } = useProgress();
  const ids = Array.from(
    { length: chapter.verseCount },
    (_, index) => `${slug}:${chapter.number}.${index + 1}`,
  );
  const read = mounted ? ids.reduce((total, id) => total + (progress.read[id] ? 1 : 0), 0) : 0;
  const percent = chapter.verseCount ? Math.round((read / chapter.verseCount) * 100) : 0;

  return (
    <header data-scripture={slug} className="border-border/70 border-b pb-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4 sm:gap-5">
          <span
            className="flex size-14 shrink-0 items-center justify-center rounded-full font-serif text-xl font-semibold tabular-nums sm:size-16 sm:text-2xl"
            style={{
              backgroundColor: "var(--scripture-soft)",
              color: "var(--scripture-accent)",
            }}
            aria-hidden="true"
          >
            {String(chapter.number).padStart(2, "0")}
          </span>
          <div>
            <p className="verse-label text-[var(--scripture-accent)]">
              {sectionLabel} {chapter.number}
              <span className="font-sanskrit text-muted-foreground ml-2 tracking-normal normal-case">
                {sectionNative}
              </span>
            </p>
            <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              {chapter.englishName}
            </h1>
            <p className="text-muted-foreground mt-2 text-sm">
              {chapter.transliterated}
              {chapter.meaning &&
              chapter.meaning.toLowerCase() !== chapter.englishName.toLowerCase()
                ? ` · ${chapter.meaning}`
                : ""}
            </p>
            <p className="font-sanskrit text-sanskrit mt-2 text-xl">{chapter.name}</p>
          </div>
        </div>

        <div className="bg-card/60 w-full shrink-0 rounded-xl border p-4 sm:w-48">
          <div className="flex items-baseline justify-between">
            <span className="verse-label text-muted-foreground">Progress</span>
            <span className="text-muted-foreground font-mono text-xs tabular-nums">{percent}%</span>
          </div>
          <div className="bg-primary/15 mt-2.5 h-1.5 overflow-hidden rounded-full">
            <div
              className="bg-primary h-full rounded-full transition-[width] duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="text-muted-foreground mt-2.5 text-[11px]">
            {read} of {chapter.verseCount} verses read
          </p>
          <Button size="sm" className="mt-3 w-full" asChild>
            <Link href={sectionHref(slug, chapter.number)}>
              <BookOpen className="size-3.5" />
              Read {sectionLabel.toLowerCase()}
            </Link>
          </Button>
        </div>
      </div>

      {chapter.summary ? (
        <Collapsible open={summaryOpen} onOpenChange={setSummaryOpen} className="mt-7">
          <div className="bg-secondary/35 rounded-xl border p-4 sm:p-5">
            <CollapsibleTrigger asChild>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 text-left"
                aria-expanded={summaryOpen}
              >
                <span className="flex items-center gap-2">
                  <span className="verse-label text-muted-foreground">
                    About this {sectionLabel.toLowerCase()}
                  </span>
                  <ChevronRight className="text-muted-foreground/50 size-3.5" />
                </span>
                <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--scripture-accent)]">
                  {summaryOpen ? "Close" : "Read summary"}
                  <ChevronDown
                    className={cn(
                      "size-4 transition-transform duration-300",
                      summaryOpen && "rotate-180",
                    )}
                  />
                </span>
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
              <p className="reading-text text-foreground/85 mt-4 max-w-2xl text-[0.98rem] leading-relaxed">
                {chapter.summary}
              </p>
            </CollapsibleContent>
            {!summaryOpen ? (
              <p className="text-muted-foreground mt-3 line-clamp-2 text-sm leading-relaxed">
                {chapter.summary}
              </p>
            ) : null}
          </div>
        </Collapsible>
      ) : null}

      <div className="mt-7 flex items-center justify-between gap-3">
        <h2 className="font-serif text-lg font-semibold">
          {chapter.verseCount} {sectionPlural.toLowerCase()}
        </h2>
        <span className="text-muted-foreground text-[11px]">Tap a verse to begin reading</span>
      </div>
    </header>
  );
}
