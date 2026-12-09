import { SearchResultCard } from "@/components/search-view/search-result-card";
import type { SearchEntry } from "@/lib/types";

export function SearchResults({
  results,
  query,
  filter,
  showEmpty,
  onOpen,
}: {
  results: SearchEntry[];
  query: string;
  filter: string;
  showEmpty: boolean;
  onOpen: (entry: SearchEntry) => void;
}) {
  if (results.length === 0 && !showEmpty) return null;

  return (
    <div className="mt-8">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-muted-foreground text-[11px]">
          {results.length} {results.length === 1 ? "result" : "results"}
          {filter !== "all" ? " in this text" : ""}
        </p>
        <p className="text-muted-foreground/70 text-[10px]">Best matches first</p>
      </div>

      {results.length > 0 ? (
        <div className="space-y-3">
          {results.map((entry) => (
            <SearchResultCard
              key={entry.id}
              entry={entry}
              query={query}
              onSelect={() => onOpen(entry)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed px-6 py-12 text-center">
          <p className="font-serif text-lg font-semibold">No verse found</p>
          <p className="text-muted-foreground mt-1.5 text-sm">
            Try a shorter phrase, a single word, or a reference like 2.47.
          </p>
        </div>
      )}
    </div>
  );
}
