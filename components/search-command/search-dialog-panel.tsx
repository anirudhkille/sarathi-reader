import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { DirectMatchItem } from "@/components/search-command/direct-match-item";
import { SearchPrompt } from "@/components/search-command/search-prompt";
import { SearchResultItem } from "@/components/search-command/search-result-item";
import type { SearchEntry } from "@/lib/types";

export function SearchDialogPanel({
  query,
  onQueryChange,
  directMatch,
  results,
  loading,
  failed,
  onSelect,
  onClose,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  directMatch: SearchEntry | null;
  results: SearchEntry[];
  loading: boolean;
  failed: boolean;
  onSelect: (entry: SearchEntry) => void;
  onClose: () => void;
}) {
  return (
    <Command shouldFilter={false} className="bg-popover">
      <CommandInput
        value={query}
        onValueChange={onQueryChange}
        placeholder="Search verses, words, or try 2.47…"
        aria-label="Search verses"
      />
      <CommandList className="max-h-[min(60vh,32rem)]">
        {query.trim().length < 2 ? <SearchPrompt /> : null}

        {directMatch ? (
          <>
            <CommandGroup heading="Jump to verse">
              <DirectMatchItem entry={directMatch} onSelect={() => onSelect(directMatch)} />
            </CommandGroup>
            <CommandSeparator />
          </>
        ) : null}

        {failed ? (
          <p className="text-muted-foreground px-4 py-6 text-center text-xs">
            Search is unavailable right now. Try again in a moment.
          </p>
        ) : null}

        {loading ? (
          <p className="text-muted-foreground px-4 py-6 text-center text-xs">
            Preparing the search index…
          </p>
        ) : null}

        {!loading && results.length > 0 ? (
          <CommandGroup heading="Verses">
            {results.map((entry) => (
              <SearchResultItem key={entry.id} entry={entry} onSelect={() => onSelect(entry)} />
            ))}
          </CommandGroup>
        ) : null}

        {!loading && !failed && query.trim().length >= 2 && results.length === 0 && !directMatch ? (
          <CommandEmpty>No verse found. Try a shorter phrase.</CommandEmpty>
        ) : null}
      </CommandList>
      <div className="bg-muted/30 text-muted-foreground flex items-center justify-between border-t px-3 py-2 text-[10px]">
        <span>Type a verse reference to jump straight there</span>
        <button
          type="button"
          className="hover:bg-muted hover:text-foreground rounded px-1.5 py-0.5"
          onClick={onClose}
        >
          esc
        </button>
      </div>
    </Command>
  );
}
