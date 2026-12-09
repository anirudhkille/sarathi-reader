"use client";

import Link from "next/link";
import { Check, Languages } from "lucide-react";
import { useReaderSettings } from "@/components/settings-provider";
import { useProgress } from "@/lib/hooks";
import { getScripture } from "@/lib/scriptures";
import type { Verse } from "@/lib/types";
import { verseReference } from "@/lib/verse";

function typeLabel(type: Verse["type"]) {
  const labels: Partial<Record<Verse["type"], string>> = {
    chaupai: "Chaupai",
    doha: "Doha",
    sortha: "Sortha",
    chhand: "Chhand",
    group: "Doha group",
  };
  return labels[type] ?? null;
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
  const language = getScripture(slug)?.language ?? "sa";
  const translation =
    verse.translations[settings.language] || verse.translations.en || verse.translations.hi || "";
  const labelText = verseReference(verse);

  return (
    <Link
      href={href}
      prefetch={false}
      data-scripture={slug}
      className="content-auto group bg-card block rounded-xl border p-5 shadow-sm transition-colors duration-300 hover:border-[var(--scripture-accent)]/45 focus-visible:border-[var(--scripture-accent)] sm:p-6"
    >
      <VerseCardHeader
        label={labelText}
        type={typeLabel(verse.type)}
        isRead={mounted && Boolean(progress.read[verse.id])}
      />

      {settings.showSanskrit ? (
        <p
          lang={language}
          className={
            dense
              ? "font-sanskrit text-sanskrit mt-3 line-clamp-3 text-lg leading-[1.9] whitespace-pre-line"
              : "font-sanskrit text-sanskrit mt-3 line-clamp-2 text-xl leading-[1.85] whitespace-pre-line sm:text-[1.35rem]"
          }
        >
          {verse.sanskrit}
        </p>
      ) : null}

      <VerseCardTranslation
        translation={translation}
        transliteration={settings.showTransliteration ? verse.transliteration : undefined}
      />
    </Link>
  );
}

function VerseCardHeader({
  label,
  type,
  isRead,
}: {
  label: string;
  type: string | null;
  isRead: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="verse-label text-[var(--scripture-ink)]">{label}</span>
      {type ? (
        <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-[9px] font-medium tracking-wide uppercase">
          {type}
        </span>
      ) : null}
      {isRead ? (
        <span className="text-primary-ink ml-auto flex items-center gap-1 text-[10px] font-medium">
          <Check className="size-3" /> Read
        </span>
      ) : null}
    </div>
  );
}

function VerseCardTranslation({
  translation,
  transliteration,
}: {
  translation: string;
  transliteration?: string;
}) {
  return (
    <>
      {transliteration ? (
        <p className="text-muted-foreground mt-2 line-clamp-1 font-serif text-xs italic">
          {transliteration}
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
    </>
  );
}
