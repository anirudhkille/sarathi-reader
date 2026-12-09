"use client";

import { useRouter } from "next/navigation";
import { SearchDialogPanel } from "@/components/search-command/search-dialog-panel";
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
import { useState } from "react";

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { entries, loading, failed } = useSearchIndex(open);

  const directMatch = findDirectMatch(entries ?? [], parseVerseReference(query));
  const results = entries ? searchEntries(entries, query, 10) : [];

  function go(entry: SearchEntry) {
    onOpenChange(false);
    setQuery("");
    router.push(verseHref(entry.scripture, entry.path, entry.scripture === "hanuman-chalisa"));
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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
          onClose={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
