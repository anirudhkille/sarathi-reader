"use client";

import { Check } from "lucide-react";
import { useReaderSettings } from "@/components/settings-provider";
import { TranslationBlock } from "@/components/verse/translation-block";
import { useVerseNavigation } from "@/components/verse/use-verse-navigation";
import { useRememberVerse, useVerseActions } from "@/components/verse/use-verse-session";
import { VerseActions } from "@/components/verse/verse-actions";
import { VersePagination } from "@/components/verse/verse-pagination";
import { VerseSanskrit } from "@/components/verse/verse-sanskrit";
import { WordMeanings } from "@/components/verse/word-meanings";
import type { Chapter, Verse, VerseNavigation } from "@/lib/types";
import { resolveVerseTranslation, verseReference } from "@/lib/verse";

interface ScriptureContext {
  slug: string;
  title: string;
  language: "sa" | "awa";
  structure: { verse: string; section: string };
}

export function VerseReader({
  scripture,
  chapter,
  verse,
  previous,
  next,
}: {
  scripture: ScriptureContext;
  chapter: Chapter;
  verse: Verse;
  previous: VerseNavigation | null;
  next: VerseNavigation | null;
}) {
  const { settings } = useReaderSettings();
  const reference = verseReference(verse);
  const translation = resolveVerseTranslation(verse.translations, settings.language);
  const session = {
    slug: scripture.slug,
    title: scripture.title,
    chapter,
    verse,
    reference,
    translation: translation.text,
  };
  const actions = useVerseActions(session);
  const touch = useVerseNavigation({ previous, next });
  useRememberVerse(session);

  return (
    <article
      data-scripture={scripture.slug}
      onTouchStart={touch.onTouchStart}
      onTouchEnd={touch.onTouchEnd}
      className="relative"
      aria-labelledby="verse-reference"
    >
      <div className="flex items-center justify-between gap-3">
        <p id="verse-reference" className="verse-label text-[var(--scripture-accent)]">
          {reference}
        </p>
        {actions.isRead ? (
          <span className="text-primary inline-flex items-center gap-1 text-[10px] font-medium">
            <Check className="size-3" /> Read
          </span>
        ) : (
          <span className="text-muted-foreground text-[10px]">{chapter.englishName}</span>
        )}
      </div>

      {settings.showSanskrit ? (
        <VerseSanskrit text={verse.sanskrit} language={scripture.language} />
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
        <TranslationBlock
          slug={scripture.slug}
          translation={translation}
          requestedLanguage={settings.language}
          reference={reference}
        />
      </div>

      {settings.showWordMeanings ? <WordMeanings value={verse.wordMeanings} /> : null}

      <VerseActions
        isBookmarked={actions.isBookmarked}
        isRead={actions.isRead}
        onBookmark={actions.handleBookmark}
        onCopy={actions.handleCopy}
        onShare={actions.handleShare}
        onRead={actions.handleRead}
      />

      <VersePagination previous={previous} next={next} />

      <p className="text-muted-foreground/70 mt-6 text-center text-[10px]">
        <span className="hidden sm:inline">Use ← → to move between verses · </span>
        Swipe left or right on a touch screen
      </p>
    </article>
  );
}
