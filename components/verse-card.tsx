"use client";

import Link from "next/link";
import { Check, Languages } from "lucide-react";
import { useReaderSettings } from "@/components/settings-provider";
import { useProgress } from "@/lib/hooks";
import type { Verse } from "@/lib/types";

function typeLabel(type: Verse["type"]) {
  if (type === "chaupai") return "Chaupai";
  if (type === "doha") return "Doha";
  if (type === "sortha") return "Sortha";
  if (type === "chhand") return "Chhand";
  if (type === "group") return "Doha group";
  return null;
}

export function VerseCard({
  verse,
  href,
  slug,
  dense = false,
}: {
  verse: Verse;
  href: string;
  slug: string;
  dense?: boolean;
}) {
  const { settings } = useReaderSettings();
  const { progress, mounted } = useProgress();
  const isRead = mounted && Boolean(progress.read[verse.id]);
  const translation =
    verse.translations[settings.language] || verse.translations.en || verse.translations.hi || "";
  const labelText =
    verse.label ??
    (verse.chapter && verse.verse ? `Verse ${verse.chapter}.${verse.verse}` : "Verse");
  const type = typeLabel(verse.type);

  return (
    <Link
      href={href}
      data-scripture={slug}
      className="group bg-card block rounded-xl border p-5 shadow-sm transition-colors duration-300 hover:border-[var(--scripture-accent)]/45 focus-visible:border-[var(--scripture-accent)] sm:p-6"
    >
      <div className="flex items-center gap-2">
        <span className="verse-label text-[var(--scripture-accent)]">{labelText}</span>
        {type ? (
          <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-[9px] font-medium tracking-wide uppercase">
            {type}
          </span>
        ) : null}
        {isRead ? (
          <span className="text-primary ml-auto flex items-center gap-1 text-[10px] font-medium">
            <Check className="size-3" /> Read
          </span>
        ) : null}
      </div>

      {settings.showSanskrit ? (
        <p
          lang={slug === "bhagavad-gita" || slug === "ashtavakra-gita" ? "sa" : "awa"}
          className={
            dense
              ? "font-sanskrit text-sanskrit mt-3 line-clamp-3 text-lg leading-[1.9] whitespace-pre-line"
              : "font-sanskrit text-sanskrit mt-3 line-clamp-2 text-xl leading-[1.85] whitespace-pre-line sm:text-[1.35rem]"
          }
        >
          {verse.sanskrit}
        </p>
      ) : null}

      {settings.showTransliteration && verse.transliteration ? (
        <p className="text-muted-foreground mt-2 line-clamp-1 font-serif text-xs italic">
          {verse.transliteration}
        </p>
      ) : null}

      {translation ? (
        <p className="reading-text text-foreground/85 mt-4 line-clamp-3 text-[0.95rem] leading-relaxed">
          {translation}
        </p>
      ) : (
        <p className="text-muted-foreground mt-4 flex items-center gap-1.5 text-xs">
          <Languages className="size-3.5" />
          Original text only — translation not available yet.
        </p>
      )}
    </Link>
  );
}
