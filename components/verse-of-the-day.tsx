import Link from "next/link";
import { ArrowRight, Sunrise } from "lucide-react";
import { verseHref } from "@/lib/routes";
import type { SearchEntry } from "@/lib/types";
import { formatLongDate } from "@/lib/utils";

export function VerseOfTheDay({ entry, date = new Date() }: { entry: SearchEntry; date?: Date }) {
  const translation = entry.en || entry.hi;
  const lang =
    entry.scripture === "bhagavad-gita" || entry.scripture === "ashtavakra-gita" ? "sa" : "awa";

  return (
    <article
      data-scripture={entry.scripture}
      className="bg-card relative mx-auto max-w-[42.5rem] overflow-hidden rounded-2xl border p-6 shadow-sm sm:p-9"
    >
      <span
        aria-hidden="true"
        className="font-sanskrit pointer-events-none absolute -top-3 right-5 text-[7rem] leading-none text-[var(--scripture-accent)]/[0.06]"
      >
        ॥
      </span>
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <p className="verse-label flex items-center gap-2 text-[var(--scripture-accent)]">
            <Sunrise className="size-3.5" strokeWidth={1.75} />
            Verse of the day
          </p>
          <p className="text-muted-foreground hidden text-[11px] sm:block">
            {formatLongDate(date)}
          </p>
        </div>

        <p className="reading-text font-sanskrit text-sanskrit mt-6 line-clamp-4 text-[1.3rem] leading-[1.9] whitespace-pre-line">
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
            className="group inline-flex items-center gap-1.5 rounded-lg px-1 text-xs font-medium text-[var(--scripture-accent)] hover:underline"
          >
            Read this verse
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <span lang={lang} className="sr-only">
          Original text
        </span>
      </div>
    </article>
  );
}
