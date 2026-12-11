"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchFilters, SearchSuggestions } from "@/components/search-view/search-filters";
import { SearchForm, SearchLoading } from "@/components/search-view/search-form";
import { SearchHeader } from "@/components/search-view/search-header";
import { DirectMatchCard } from "@/components/search-view/search-result-card";
import { SearchResults } from "@/components/search-view/search-results";
import { verseHref } from "@/lib/routes";
import { findDirectMatch, parseVerseReference, searchEntries } from "@/lib/search";
import type { SearchEntry } from "@/lib/types";
import { useSearchIndex } from "@/lib/use-search-index";

export function SearchView({ scriptures }: { scriptures: { slug: string; title: string }[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = React.useState(searchParams.get("q") ?? "");
  const [filter, setFilter] = React.useState("all");
  const deferredQuery = React.useDeferredValue(query);
  const wantsSearch = deferredQuery.trim().length >= 2;
  const { entries, loading, failed } = useSearchIndex(wantsSearch);

  const directMatch = React.useMemo(
    () => findDirectMatch(entries ?? [], parseVerseReference(deferredQuery)),
    [deferredQuery, entries],
  );
  const results = React.useMemo(() => {
    if (!entries) return [];
    return searchEntries(entries, deferredQuery, 48).filter(
      (entry) => filter === "all" || entry.scripture === filter,
    );
  }, [deferredQuery, entries, filter]);

  function open(entry: SearchEntry) {
    router.push(verseHref(entry.scripture, entry.path, entry.scripture === "hanuman-chalisa"));
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (directMatch) return open(directMatch);
    if (results[0]) open(results[0]);
  }

  const showEmpty =
    !loading && deferredQuery.trim().length >= 2 && results.length === 0 && !directMatch;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <SearchHeader onReference={setQuery} />
      <SearchForm query={query} onQueryChange={setQuery} onSubmit={onSubmit} />
      <SearchFilters filter={filter} onFilterChange={setFilter} scriptures={scriptures} />

      {deferredQuery.trim().length < 2 ? <SearchSuggestions onPick={setQuery} /> : null}
      {loading ? <SearchLoading /> : null}
      {failed ? (
        <p className="text-muted-foreground mt-8 text-sm">
          Search is unavailable right now. Try again in a moment.
        </p>
      ) : null}
      {directMatch ? (
        <DirectMatchCard entry={directMatch} onSelect={() => open(directMatch)} />
      ) : null}
      {!loading ? (
        <SearchResults
          results={results}
          query={deferredQuery}
          filter={filter}
          showEmpty={showEmpty}
          onOpen={open}
        />
      ) : null}
    </div>
  );
}
