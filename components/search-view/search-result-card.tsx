import { ArrowRight } from "lucide-react";
import { Highlight } from "@/components/search-view/highlight";
import { getScripture } from "@/lib/scriptures";
import type { SearchEntry } from "@/lib/types";

export function SearchResultCard({
  entry,
  query,
  onSelect,
}: {
  entry: SearchEntry;
  query: string;
  onSelect: () => void;
}) {
  const language = getScripture(entry.scripture)?.language ?? "sa";

  return (
    <button
      type="button"
      onClick={onSelect}
      data-scripture={entry.scripture}
      className="group bg-card block w-full rounded-xl border p-5 text-left shadow-sm transition-colors hover:border-[var(--scripture-accent)]/45"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="verse-label text-[var(--scripture-accent)]">{entry.reference}</span>
        <span className="text-muted-foreground text-[10px] tracking-wide uppercase">
          {entry.scriptureTitle}
        </span>
      </div>
      <p
        lang={language}
        className="font-sanskrit text-sanskrit mt-2.5 line-clamp-3 text-lg leading-[1.9] whitespace-pre-line"
      >
        <Highlight text={entry.sanskrit} query={query} />
      </p>
      {entry.transliteration ? (
        <p className="text-muted-foreground mt-2 line-clamp-1 font-serif text-xs italic">
          <Highlight text={entry.transliteration} query={query} />
        </p>
      ) : null}
      {entry.en || entry.hi ? (
        <p className="text-foreground/80 mt-3 line-clamp-3 font-serif text-sm leading-relaxed">
          <Highlight text={entry.en || entry.hi} query={query} />
        </p>
      ) : null}
    </button>
  );
}

export function DirectMatchCard({ entry, onSelect }: { entry: SearchEntry; onSelect: () => void }) {
  return (
    <div className="mt-8">
      <p className="verse-label text-muted-foreground mb-2">Jump straight there</p>
      <button
        type="button"
        onClick={onSelect}
        data-scripture={entry.scripture}
        className="group bg-card flex w-full items-center gap-4 rounded-xl border p-4 text-left shadow-sm transition-colors hover:border-[var(--scripture-accent)]/45"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[var(--scripture-soft)] font-serif text-sm font-semibold text-[var(--scripture-accent)]">
          {entry.path[0]}.{entry.path[1]}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium">{entry.reference}</span>
          <span className="text-muted-foreground mt-0.5 block text-xs">{entry.scriptureTitle}</span>
        </span>
        <ArrowRight className="text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}
