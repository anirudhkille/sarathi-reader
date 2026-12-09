"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Languages,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { useReaderSettings } from "@/components/settings-provider";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useProgress } from "@/lib/hooks";
import { getTranslator } from "@/lib/translations";
import { readBookmarks, saveLastRead, setVerseRead, toggleBookmark } from "@/lib/storage";
import type { Chapter, Verse } from "@/lib/types";
import { cn } from "@/lib/utils";

interface VerseNavigation {
  href: string;
  label: string;
  sublabel: string;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(area);
      return copied;
    } catch {
      return false;
    }
  }
}

export function VerseReader({
  scripture,
  chapter,
  verse,
  previous,
  next,
}: {
  scripture: {
    slug: string;
    title: string;
    language: "sa" | "awa";
    structure: { verse: string; section: string };
  };
  chapter: Chapter;
  verse: Verse;
  previous: VerseNavigation | null;
  next: VerseNavigation | null;
}) {
  const router = useRouter();
  const { settings } = useReaderSettings();
  const { progress, mounted } = useProgress();
  const [meaningsOpen, setMeaningsOpen] = React.useState(false);
  const touchStart = React.useRef<{ x: number; y: number } | null>(null);

  const isBookmarked = mounted
    ? readBookmarks().some((bookmark) => bookmark.id === verse.id)
    : false;
  const isRead = mounted && Boolean(progress.read[verse.id]);

  const reference = verse.label ?? `${scripture.structure.verse} ${chapter.number}.${verse.verse}`;
  const translation =
    verse.translations[settings.language] || verse.translations.en || verse.translations.hi || "";
  const fallbackLanguage =
    !verse.translations[settings.language] && translation
      ? settings.language === "hi"
        ? "English"
        : "Hindi"
      : null;
  const translator = getTranslator(scripture.slug, settings.language);
  const effectiveTranslator =
    verse.translations[settings.language] !== undefined
      ? translator
      : getTranslator(scripture.slug, fallbackLanguage === "Hindi" ? "hi" : "en");

  const bookmark = React.useMemo(
    () => ({
      id: verse.id,
      scripture: scripture.slug,
      path: verse.path,
      title: `${reference} · ${chapter.englishName}`,
      reference,
      sanskrit: verse.sanskrit,
      translation,
      createdAt: Date.now(),
    }),
    [
      chapter.englishName,
      reference,
      scripture.slug,
      translation,
      verse.id,
      verse.path,
      verse.sanskrit,
    ],
  );

  // Remember this verse silently, so “Continue reading” always feels natural.
  React.useEffect(() => {
    saveLastRead({
      scripture: scripture.slug,
      path: verse.path,
      title: scripture.title,
      reference,
      updatedAt: Date.now(),
    });
  }, [reference, scripture.slug, scripture.title, verse.path]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable ||
        target?.closest("[role='dialog']")
      ) {
        return;
      }
      if (event.key === "ArrowLeft" && previous) {
        router.push(previous.href);
      }
      if (event.key === "ArrowRight" && next) {
        router.push(next.href);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, previous, router]);

  function handleBookmark() {
    const added = toggleBookmark(bookmark);
    toast.success(added ? "Bookmarked" : "Bookmark removed", {
      description: added ? reference : undefined,
    });
  }

  async function handleCopy() {
    const text = [
      verse.sanskrit,
      verse.transliteration,
      translation,
      "",
      `— ${scripture.title}, ${reference}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    const copied = await copyText(text);
    toast[copied ? "success" : "error"](copied ? "Verse copied" : "Could not copy this verse");
  }

  async function handleShare() {
    const url = window.location.href;
    const shareData = {
      title: `${reference} · ${scripture.title}`,
      text: `${verse.sanskrit}\n\n${translation}`,
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
      }
    }
    const copied = await copyText(url);
    toast[copied ? "success" : "error"](copied ? "Link copied" : "Could not share this verse");
  }

  function handleRead() {
    setVerseRead(verse.id, !isRead);
    toast.success(isRead ? "Marked as unread" : "Marked as read", {
      description: isRead ? undefined : reference,
    });
  }

  function onTouchStart(event: React.TouchEvent) {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function onTouchEnd(event: React.TouchEvent) {
    if (!touchStart.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (dx > 0 && previous) router.push(previous.href);
    if (dx < 0 && next) router.push(next.href);
  }

  const sanskritLines = verse.sanskrit
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <article
      data-scripture={scripture.slug}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative"
      aria-labelledby="verse-reference"
    >
      <div className="flex items-center justify-between gap-3">
        <p id="verse-reference" className="verse-label text-[var(--scripture-accent)]">
          {reference}
        </p>
        {isRead ? (
          <span className="text-primary inline-flex items-center gap-1 text-[10px] font-medium">
            <Check className="size-3" /> Read
          </span>
        ) : (
          <span className="text-muted-foreground text-[10px]">{chapter.englishName}</span>
        )}
      </div>

      {settings.showSanskrit ? (
        <div className="mt-8 text-center sm:mt-10">
          <div lang={scripture.language} className="sanskrit-text whitespace-pre-line">
            {sanskritLines.map((line, index) => (
              <p
                key={`${line}-${index}`}
                className={cn(
                  "mx-auto max-w-[34rem]",
                  index > 0 && "mt-2",
                  /उवाच$/.test(line) && "text-muted-foreground text-[0.82em] tracking-wide",
                )}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      ) : null}

      {settings.showTransliteration && verse.transliteration ? (
        <p className="transliteration-text text-muted-foreground mt-6 text-center text-sm sm:text-[0.95rem]">
          {verse.transliteration}
        </p>
      ) : null}

      <div className="gold-divider my-8" aria-hidden="true">
        <span className="font-sanskrit text-sm">॥</span>
      </div>

      <div className="reading-text text-foreground/90">
        {translation ? (
          <>
            <p className="whitespace-pre-line">{translation}</p>
            <div className="text-muted-foreground mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[11px]">
              <Languages className="size-3.5" strokeWidth={1.75} />
              {fallbackLanguage ? (
                <span className="text-accent-foreground/80">
                  {settings.language === "hi" ? "हिन्दी" : "English"} translation unavailable —
                  showing {fallbackLanguage}.
                </span>
              ) : (
                <span>Translated by {effectiveTranslator?.name ?? "an anonymous translator"}</span>
              )}
              {!fallbackLanguage && effectiveTranslator ? (
                <span className="text-muted-foreground/60">· {effectiveTranslator.source}</span>
              ) : null}
            </div>
          </>
        ) : (
          <div className="bg-card/60 rounded-xl border border-dashed px-5 py-6">
            <p className="text-foreground font-serif text-sm">
              This text is presented in its original language.
            </p>
            <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
              A translation for {reference} is not available in this dataset yet. You can still read
              the original, bookmark it, and make notes.
            </p>
          </div>
        )}
      </div>

      {settings.showWordMeanings && verse.wordMeanings ? (
        <Collapsible open={meaningsOpen} onOpenChange={setMeaningsOpen} className="mt-8">
          <div className="bg-secondary/30 rounded-xl border">
            <CollapsibleTrigger asChild>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                aria-expanded={meaningsOpen}
              >
                <span className="text-muted-foreground flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase">
                  <Languages className="size-3.5" />
                  Word meanings
                </span>
                <ChevronDown
                  className={cn(
                    "text-muted-foreground size-4 transition-transform duration-300",
                    meaningsOpen && "rotate-180",
                  )}
                />
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="border-t px-4 py-4">
              <div className="flex flex-wrap gap-2">
                {verse.wordMeanings
                  .split(";")
                  .map((meaning) => meaning.trim())
                  .filter(Boolean)
                  .map((meaning, index) => {
                    const [word, ...rest] = meaning.split("—");
                    return (
                      <span
                        key={`${meaning}-${index}`}
                        className="bg-card text-muted-foreground rounded-lg px-2.5 py-1.5 text-xs"
                      >
                        {rest.length ? (
                          <>
                            <span className="font-sanskrit text-foreground">{word.trim()}</span> —{" "}
                            {rest.join("—").trim()}
                          </>
                        ) : (
                          meaning
                        )}
                      </span>
                    );
                  })}
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      ) : null}

      <div
        className="bg-card mt-9 grid grid-cols-4 gap-1 rounded-xl border p-1.5 shadow-sm"
        role="group"
        aria-label="Verse actions"
      >
        <Button
          variant="ghost"
          className="text-muted-foreground hover:text-foreground h-auto flex-col gap-1.5 px-1 py-2.5 text-[10px] font-medium sm:flex-row sm:text-xs"
          onClick={handleBookmark}
          aria-pressed={isBookmarked}
        >
          {isBookmarked ? (
            <BookmarkCheck className="text-accent size-[18px]" strokeWidth={1.75} />
          ) : (
            <Bookmark className="size-[18px]" strokeWidth={1.75} />
          )}
          {isBookmarked ? "Saved" : "Bookmark"}
        </Button>
        <Button
          variant="ghost"
          className="text-muted-foreground hover:text-foreground h-auto flex-col gap-1.5 px-1 py-2.5 text-[10px] font-medium sm:flex-row sm:text-xs"
          onClick={handleCopy}
        >
          <Copy className="size-[18px]" strokeWidth={1.75} />
          Copy
        </Button>
        <Button
          variant="ghost"
          className="text-muted-foreground hover:text-foreground h-auto flex-col gap-1.5 px-1 py-2.5 text-[10px] font-medium sm:flex-row sm:text-xs"
          onClick={handleShare}
        >
          <Share2 className="size-[18px]" strokeWidth={1.75} />
          Share
        </Button>
        <Button
          variant="ghost"
          className={cn(
            "hover:text-foreground h-auto flex-col gap-1.5 px-1 py-2.5 text-[10px] font-medium sm:flex-row sm:text-xs",
            isRead ? "text-primary" : "text-muted-foreground",
          )}
          onClick={handleRead}
          aria-pressed={isRead}
        >
          <CheckCircle2 className="size-[18px]" strokeWidth={1.75} />
          {isRead ? "Read" : "Mark read"}
        </Button>
      </div>

      <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Previous and next verse">
        {previous ? (
          <Link
            href={previous.href}
            className="group bg-card hover:border-primary/40 flex min-w-0 items-center gap-3 rounded-xl border p-4 shadow-sm transition-colors"
          >
            <ChevronLeft className="text-muted-foreground size-5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
            <span className="min-w-0 text-left">
              <span className="text-muted-foreground block text-[10px] tracking-[0.12em] uppercase">
                Previous
              </span>
              <span className="mt-1 block truncate text-sm font-medium">{previous.label}</span>
              <span className="text-muted-foreground block truncate text-[11px]">
                {previous.sublabel}
              </span>
            </span>
          </Link>
        ) : (
          <div className="text-muted-foreground hidden rounded-xl border border-dashed p-4 text-xs sm:flex sm:items-center sm:justify-center">
            Beginning of this text
          </div>
        )}
        {next ? (
          <Link
            href={next.href}
            className="group bg-card hover:border-primary/40 flex min-w-0 items-center justify-end gap-3 rounded-xl border p-4 text-right shadow-sm transition-colors sm:col-start-2"
          >
            <span className="min-w-0">
              <span className="text-muted-foreground block text-[10px] tracking-[0.12em] uppercase">
                Next
              </span>
              <span className="mt-1 block truncate text-sm font-medium">{next.label}</span>
              <span className="text-muted-foreground block truncate text-[11px]">
                {next.sublabel}
              </span>
            </span>
            <ChevronRight className="text-muted-foreground size-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <div className="text-muted-foreground hidden rounded-xl border border-dashed p-4 text-xs sm:flex sm:items-center sm:justify-center">
            End of this text
          </div>
        )}
      </nav>

      <p className="text-muted-foreground/70 mt-6 text-center text-[10px]">
        <span className="hidden sm:inline">Use ← → to move between verses · </span>
        Swipe left or right on a touch screen
      </p>
    </article>
  );
}
