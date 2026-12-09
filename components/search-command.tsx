"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { SearchDialogPanel } from "@/components/search-command/search-dialog-panel";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { verseHref } from "@/lib/routes";
import { findDirectMatch, parseVerseReference, searchEntries } from "@/lib/search";
import type { SearchEntry } from "@/lib/types";
import { useSearchIndex } from "@/lib/use-search-index";
import { cn } from "@/lib/utils";

export function SearchCommand({ className }: { className?: string }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const { entries, loading, failed } = useSearchIndex(open);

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

  const directMatch = React.useMemo(
    () => findDirectMatch(entries ?? [], parseVerseReference(query)),
    [entries, query],
  );
  const results = React.useMemo(
    () => (entries ? searchEntries(entries, query, 10) : []),
    [entries, query],
  );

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
          <SearchDialogPanel
            query={query}
            onQueryChange={setQuery}
            directMatch={directMatch}
            results={results}
            loading={loading}
            failed={failed}
            onSelect={go}
            onClose={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
