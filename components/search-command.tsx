"use client";

import * as React from "react";
import Fuse from "fuse.js";
import { CornerDownLeft, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { verseHref } from "@/lib/routes";
import type { SearchEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

const fuseOptions = {
  keys: [
    { name: "sanskrit", weight: 0.42 },
    { name: "transliteration", weight: 0.2 },
    { name: "en", weight: 0.24 },
    { name: "hi", weight: 0.14 },
    { name: "reference", weight: 0.3 },
  ],
  threshold: 0.33,
  ignoreLocation: true,
  minMatchCharLength: 2,
  includeScore: true,
};

function parseReference(query: string) {
  const match = query.trim().match(/^(\d{1,2})\s*[.:]\s*(\d{1,3})$/);
  if (!match) return null;
  return { chapter: match[1], verse: match[2] };
}

export function SearchCommand({ className }: { className?: string }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [entries, setEntries] = React.useState<SearchEntry[] | null>(null);
  const [loading, setLoading] = React.useState(false);
  const fuseRef = React.useRef<Fuse<SearchEntry> | null>(null);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  React.useEffect(() => {
    if (!open || entries) return;
    let cancelled = false;
    setLoading(true);
    fetch("/search-index.json")
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<SearchEntry[]>;
      })
      .then((data) => {
        if (cancelled) return;
        setEntries(data);
        fuseRef.current = new Fuse(data, fuseOptions);
      })
      .catch(() => {
        if (cancelled) return;
        toast.error("Search is taking a moment. Try the full search page.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, entries]);

  const reference = parseReference(query);
  const directMatch = React.useMemo(() => {
    if (!reference || !entries) return null;
    return (
      entries.find(
        (entry) =>
          entry.scripture === "bhagavad-gita" &&
          entry.path[0] === reference.chapter &&
          entry.path[1] === reference.verse,
      ) ??
      entries.find(
        (entry) => entry.path[0] === reference.chapter && entry.path[1] === reference.verse,
      ) ??
      null
    );
  }, [entries, reference]);

  const results = React.useMemo(() => {
    const clean = query.trim();
    if (clean.length < 2 || !fuseRef.current) return [];
    return fuseRef.current
      .search(clean)
      .slice(0, 10)
      .map((result) => result.item);
  }, [query]);

  function go(entry: SearchEntry) {
    setOpen(false);
    setQuery("");
    router.push(verseHref(entry.scripture, entry.path, entry.scripture === "hanuman-chalisa"));
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => setOpen(true)}
        className={cn(
          "border-border/80 bg-card/60 text-muted-foreground h-9 justify-start gap-2 px-3",
          className,
        )}
        aria-label="Search all scriptures"
      >
        <Search className="size-4" strokeWidth={1.75} />
        <span className="hidden sm:inline">Search</span>
        <kbd className="bg-muted/60 text-muted-foreground ml-auto hidden items-center gap-0.5 rounded border px-1.5 py-0.5 font-sans text-[10px] font-medium sm:inline-flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="top-[12%] max-w-2xl translate-y-0 gap-0 overflow-hidden p-0 sm:top-[15%]">
          <DialogHeader className="sr-only">
            <DialogTitle>Search all scriptures</DialogTitle>
            <DialogDescription>
              Search Sanskrit, transliteration and translations, or type a verse reference such as
              2.47.
            </DialogDescription>
          </DialogHeader>
          <Command shouldFilter={false} className="bg-popover">
            <CommandInput
              value={query}
              onValueChange={setQuery}
              placeholder="Search verses, words, or try 2.47…"
              aria-label="Search verses"
            />
            <CommandList className="max-h-[min(60vh,32rem)]">
              {query.trim().length < 2 ? (
                <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
                  <Sparkles className="text-accent size-5" strokeWidth={1.75} />
                  <p className="text-sm font-medium">Search across four scriptures</p>
                  <p className="text-muted-foreground max-w-sm text-xs leading-relaxed">
                    Try “duty”, “कर्म”, “Ashtavakra”, or jump directly with a reference like{" "}
                    <span className="font-mono">2.47</span>.
                  </p>
                </div>
              ) : null}

              {directMatch ? (
                <>
                  <CommandGroup heading="Jump to verse">
                    <CommandItem
                      value={`direct-${directMatch.id}`}
                      onSelect={() => go(directMatch)}
                      className="gap-3 py-3"
                    >
                      <span className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold">
                        {directMatch.path[0]}.{directMatch.path[1]}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">
                          {directMatch.reference}
                        </span>
                        <span className="text-muted-foreground block truncate text-xs">
                          {directMatch.scriptureTitle}
                        </span>
                      </span>
                      <CornerDownLeft className="text-muted-foreground size-3.5" />
                    </CommandItem>
                  </CommandGroup>
                  <CommandSeparator />
                </>
              ) : null}

              {loading ? (
                <p className="text-muted-foreground px-4 py-6 text-center text-xs">
                  Preparing the search index…
                </p>
              ) : null}

              {!loading && results.length > 0 ? (
                <CommandGroup heading="Verses">
                  {results.map((entry) => (
                    <CommandItem
                      key={entry.id}
                      value={`${entry.id}-${entry.reference}`}
                      onSelect={() => go(entry)}
                      className="items-start gap-3 py-3"
                    >
                      <span className="bg-secondary text-muted-foreground mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-semibold tabular-nums">
                        {entry.path[0]}.{entry.path[1]}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="text-primary truncate text-xs font-medium">
                            {entry.reference}
                          </span>
                          <span className="text-muted-foreground shrink-0 text-[10px] tracking-wide uppercase">
                            {entry.scriptureTitle}
                          </span>
                        </span>
                        <span className="font-sanskrit text-foreground mt-0.5 block truncate text-sm">
                          {entry.sanskrit.split("\n")[0]}
                        </span>
                        {entry.en ? (
                          <span className="text-muted-foreground mt-0.5 block truncate text-xs">
                            {entry.en}
                          </span>
                        ) : null}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              ) : null}

              {!loading && query.trim().length >= 2 && results.length === 0 && !directMatch ? (
                <CommandEmpty>No verse found. Try a shorter phrase.</CommandEmpty>
              ) : null}
            </CommandList>
            <div className="bg-muted/30 text-muted-foreground flex items-center justify-between border-t px-3 py-2 text-[10px]">
              <span className="flex items-center gap-1.5">
                <CornerDownLeft className="size-3" /> to open
              </span>
              <button
                type="button"
                className="hover:bg-muted hover:text-foreground rounded px-1.5 py-0.5"
                onClick={() => setOpen(false)}
              >
                esc
              </button>
            </div>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
