"use client";

import * as React from "react";
import Link from "next/link";
import { List, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { sectionHref, verseHref } from "@/lib/routes";
import type { Chapter, Verse } from "@/lib/types";
import { cn } from "@/lib/utils";

function ContentsList({
  slug,
  title,
  chapters,
  verses,
  activeChapter,
  activeVerse,
  sectionLabel,
  onNavigate,
}: {
  slug: string;
  title: string;
  chapters: Chapter[];
  verses: Verse[];
  activeChapter: string;
  activeVerse: string;
  sectionLabel: string;
  onNavigate?: () => void;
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
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors",
                    active
                      ? "bg-[var(--scripture-soft)] font-medium text-[var(--scripture-ink)]"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <span className="w-4 shrink-0 font-mono text-[10px] tabular-nums opacity-70">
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
                onClick={onNavigate}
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

export function ReaderContents(props: {
  slug: string;
  title: string;
  chapters: Chapter[];
  verses: Verse[];
  activeChapter: string;
  activeVerse: string;
  sectionLabel: string;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <aside className="hidden lg:block" data-scripture={props.slug}>
        <div className="sticky top-[calc(var(--header-height)+1.5rem)] max-h-[calc(100svh-var(--header-height)-3rem)] overflow-y-auto pr-4">
          <ContentsList {...props} />
        </div>
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 lg:hidden"
            aria-label="Open chapter and verse list"
          >
            <List className="size-4" />
            Contents
          </Button>
        </SheetTrigger>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="w-[84%] overflow-y-auto p-0 sm:max-w-sm"
        >
          <SheetHeader className="flex flex-row items-center justify-between border-b px-5 py-4 text-left">
            <SheetTitle className="font-serif text-lg">Navigate</SheetTitle>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-md p-1.5"
              aria-label="Close contents"
            >
              <X className="size-4" />
            </button>
          </SheetHeader>
          <div className="p-5" data-scripture={props.slug}>
            <ContentsList {...props} onNavigate={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
