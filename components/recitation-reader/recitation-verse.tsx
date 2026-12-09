import Link from "next/link";
import { Bookmark, BookmarkCheck, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Verse } from "@/lib/types";
import { verseReference } from "@/lib/verse";
import { cn } from "@/lib/utils";

export function RecitationVerse({
  verse,
  index,
  recitation,
  bookmarked,
  language,
  showSanskrit,
  showTransliteration,
  translation,
  onBookmark,
}: {
  verse: Verse;
  index: number;
  recitation: boolean;
  bookmarked: boolean;
  language: "sa" | "awa";
  showSanskrit: boolean;
  showTransliteration: boolean;
  translation: string;
  onBookmark: () => void;
}) {
  return (
    <section
      id={`verse-${verse.path[0]}`}
      data-index={index}
      data-verse={verse.id}
      className="scroll-mt-36"
      aria-labelledby={`label-${verse.id}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p id={`label-${verse.id}`} className="verse-label text-[var(--scripture-accent)]">
          {verseReference(verse)}
        </p>
        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onBookmark}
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

      {showSanskrit ? (
        <p
          lang={language}
          className={cn(
            "font-sanskrit text-sanskrit mt-4 text-center whitespace-pre-line",
            recitation
              ? "text-[clamp(1.75rem,1.3rem+2vw,2.35rem)] leading-[2.05]"
              : "text-[clamp(1.4rem,1.2rem+1vw,1.75rem)] leading-[2]",
          )}
        >
          {verse.sanskrit}
        </p>
      ) : null}

      {showTransliteration && verse.transliteration ? (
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
}
