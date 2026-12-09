import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { verseHref } from "@/lib/routes";
import type { SearchEntry } from "@/lib/types";
import { formatLongDate } from "@/lib/utils";

export function VerseOfTheDay({ entry, date }: { entry: SearchEntry; date: Date }) {
  const translation = entry.en || entry.hi;

  return (
    <article
      data-scripture={entry.scripture}
      className="bg-card relative mx-auto max-w-[42.5rem] overflow-hidden rounded-xl border p-6 sm:p-8"
    >
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="verse-label text-[var(--scripture-ink)]">Verse of the day</p>
          <p className="text-muted-foreground text-[11px]">{formatLongDate(date)}</p>
        </div>

        <p className="font-sanskrit text-sanskrit mt-6 line-clamp-4 text-[1.3rem] leading-[1.9] whitespace-pre-line">
          {entry.sanskrit}
        </p>

        <div className="gold-divider my-5" aria-hidden="true">
          <span className="font-sanskrit text-[10px]">॥</span>
        </div>

        {translation ? (
          <p className="text-foreground/85 font-serif text-sm leading-relaxed sm:text-[0.95rem]">
            {translation}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium">{entry.reference}</p>
            <p className="text-muted-foreground mt-0.5 text-[11px]">{entry.scriptureTitle}</p>
          </div>
          <Link
            href={verseHref(entry.scripture, entry.path, entry.scripture === "hanuman-chalisa")}
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-[var(--scripture-ink)] hover:underline"
          >
            Open {entry.reference}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
