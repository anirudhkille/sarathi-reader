"use client";

import * as React from "react";
import Link from "next/link";
import { Bookmark, BookmarkCheck, Gauge, Link2, Pause, Play, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useReaderSettings } from "@/components/settings-provider";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useProgress } from "@/lib/hooks";
import { readBookmarks, saveLastRead, toggleBookmark } from "@/lib/storage";
import type { Verse } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RecitationReader({
  slug,
  title,
  verses,
}: {
  slug: string;
  title: string;
  verses: Verse[];
}) {
  const { settings } = useReaderSettings();
  const { progress } = useProgress();
  const [playing, setPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(24);
  const [recitation, setRecitation] = React.useState(false);
  const [current, setCurrent] = React.useState(0);
  const [bookmarks, setBookmarks] = React.useState<string[]>([]);

  React.useEffect(() => {
    setBookmarks(readBookmarks().map((bookmark) => bookmark.id));
  }, []);

  React.useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPlaying(false);
      return;
    }
    const step = (now: number) => {
      const delta = Math.min(64, now - last);
      last = now;
      window.scrollBy(0, (speed * delta) / 1000);
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setPlaying(false);
        return;
      }
      frame = window.requestAnimationFrame(step);
    };
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [playing, speed]);

  React.useEffect(() => {
    const nodes = verses
      .map((verse) => document.getElementById(`verse-${verse.path[0]}`))
      .filter((node): node is HTMLElement => Boolean(node));
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number(visible.target.getAttribute("data-index"));
        if (!Number.isNaN(index)) setCurrent(index);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.25, 0.6, 1] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [verses]);

  React.useEffect(() => {
    const verse = verses[current];
    if (!verse) return;
    saveLastRead({
      scripture: slug,
      path: verse.path,
      title,
      reference: verse.label ?? `Verse ${verse.verse}`,
      updatedAt: Date.now(),
    });
  }, [current, slug, title, verses]);

  function handleBookmark(verse: Verse) {
    const translation = verse.translations.en ?? verse.translations.hi ?? "";
    const added = toggleBookmark({
      id: verse.id,
      scripture: slug,
      path: verse.path,
      title: `${verse.label ?? `Verse ${verse.verse}`} · ${title}`,
      reference: verse.label ?? `Verse ${verse.verse}`,
      sanskrit: verse.sanskrit,
      translation,
      createdAt: Date.now(),
    });
    setBookmarks(readBookmarks().map((bookmark) => bookmark.id));
    toast.success(added ? "Bookmarked" : "Bookmark removed");
  }

  const hasHindi = verses.some((verse) => verse.translations.hi);
  const readCount = Object.keys(progress.read).filter((id) => id.startsWith(`${slug}:`)).length;

  return (
    <div data-scripture={slug}>
      <div className="border-border/70 bg-background/90 sticky top-[var(--header-height)] z-30 border-y backdrop-blur-xl">
        <div className="mx-auto flex max-w-[42.5rem] flex-wrap items-center gap-x-3 gap-y-2 px-5 py-3">
          <Button
            type="button"
            size="sm"
            className="gap-2"
            onClick={() => setPlaying((value) => !value)}
            aria-pressed={playing}
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            {playing ? "Pause" : "Recite"}
          </Button>
          <div className="text-muted-foreground flex items-center gap-2 text-[11px]">
            <span className="font-mono tabular-nums">
              {String(current + 1).padStart(2, "0")} / {verses.length}
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{readCount} marked read</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Gauge className="text-muted-foreground size-3.5" />
            <Slider
              value={[speed]}
              min={10}
              max={72}
              step={2}
              onValueChange={([value]) => setSpeed(value ?? 24)}
              className="w-20 sm:w-28"
              aria-label="Auto-scroll speed"
            />
            <Button
              type="button"
              variant={recitation ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setRecitation((value) => !value)}
              aria-pressed={recitation}
              className="gap-1.5"
            >
              <Sparkles className="size-3.5" />
              <span className="hidden sm:inline">Recitation mode</span>
              <span className="sm:hidden">Focus</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[42.5rem] px-5 py-10 sm:py-14">
        {settings.language === "hi" && !hasHindi ? (
          <p className="text-muted-foreground mb-8 rounded-lg border border-dashed px-4 py-3 text-xs">
            हिन्दी अनुवाद इस पाठ के लिए उपलब्ध नहीं है। अंग्रेज़ी अर्थ दिखाया जा रहा है।
          </p>
        ) : null}

        <div className={cn(recitation ? "space-y-16" : "space-y-12")}>
          {verses.map((verse, index) => {
            const translation =
              verse.translations[settings.language] || verse.translations.en || "";
            const bookmarked = bookmarks.includes(verse.id);
            return (
              <section
                key={verse.id}
                id={`verse-${verse.path[0]}`}
                data-index={index}
                data-verse={verse.id}
                className="scroll-mt-36"
                aria-labelledby={`label-${verse.id}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p
                    id={`label-${verse.id}`}
                    className="verse-label text-[var(--scripture-accent)]"
                  >
                    {verse.label ?? `Verse ${verse.verse}`}
                  </p>
                  <div className="flex items-center gap-0.5">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleBookmark(verse)}
                      aria-label={bookmarked ? "Remove bookmark" : "Bookmark verse"}
                      aria-pressed={bookmarked}
                    >
                      {bookmarked ? (
                        <BookmarkCheck className="text-accent size-4" />
                      ) : (
                        <Bookmark className="size-4" />
                      )}
                    </Button>
                    <Button variant="ghost" size="icon-sm" asChild>
                      <Link href={`#verse-${verse.path[0]}`} aria-label="Link to this verse">
                        <Link2 className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <p
                  lang="awa"
                  className={cn(
                    "font-sanskrit text-sanskrit mt-4 text-center whitespace-pre-line",
                    recitation
                      ? "text-[clamp(1.75rem,1.3rem+2vw,2.35rem)] leading-[2.05]"
                      : "text-[clamp(1.4rem,1.2rem+1vw,1.75rem)] leading-[2]",
                  )}
                >
                  {verse.sanskrit}
                </p>

                {settings.showTransliteration && verse.transliteration ? (
                  <p className="text-muted-foreground mt-4 text-center font-serif text-sm leading-relaxed italic">
                    {verse.transliteration}
                  </p>
                ) : null}

                <div className="gold-divider my-6" aria-hidden="true">
                  <span className="font-sanskrit text-[10px]">॥</span>
                </div>

                {translation ? (
                  <p
                    className={cn(
                      "reading-text text-foreground/85 text-center",
                      recitation && "text-[1.1rem]",
                    )}
                  >
                    {translation}
                  </p>
                ) : null}
              </section>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col items-center gap-3 border-t pt-10 text-center">
          <p className="font-sanskrit text-accent text-2xl">॥</p>
          <p className="font-serif text-lg font-semibold">जय श्री राम · Jai Shri Ram</p>
          <p className="text-muted-foreground max-w-sm text-xs leading-relaxed">
            You have reached the end of the Hanuman Chalisa. May the reading bring steadiness and
            courage.
          </p>
        </div>
      </div>
    </div>
  );
}
