"use client";

import * as React from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import { ArrowRight, CornerDownLeft, Loader2, Search, Sparkles, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { verseHref } from "@/lib/routes";
import type { SearchEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

const fuseOptions = {
  keys: [
    { name: "sanskrit", weight: 0.4 },
    { name: "transliteration", weight: 0.2 },
    { name: "en", weight: 0.24 },
    { name: "hi", weight: 0.14 },
    { name: "reference", weight: 0.35 },
  ],
  threshold: 0.34,
  ignoreLocation: true,
  minMatchCharLength: 2,
  includeMatches: false,
};

function parseReference(query: string) {
  const match = query.trim().match(/^(\d{1,2})\s*[.:]\s*(\d{1,3})$/);
  if (!match) return null;
  return { chapter: match[1], verse: match[2] };
}

function Highlight({ text, query }: { text: string; query: string }) {
  const clean = query.trim();
  if (!clean) return <>{text}</>;
  const terms = Array.from(new Set(clean.split(/\s+/).filter((term) => term.length > 1)));
  if (terms.length === 0) return <>{text}</>;
  const escaped = terms
    .sort((a, b) => b.length - a.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <mark key={`${part}-${index}`} className="bg-accent/35 rounded-[2px] px-0.5 text-inherit">
            {part}
          </mark>
        ) : (
          <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

export function SearchView({ scriptures }: { scriptures: { slug: string; title: string }[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = React.useState(searchParams.get("q") ?? "");
  const [entries, setEntries] = React.useState<SearchEntry[] | null>(null);
  const [fuse, setFuse] = React.useState<Fuse<SearchEntry> | null>(null);
  const [filter, setFilter] = React.useState("all");
  const [loading, setLoading] = React.useState(true);
  const deferredQuery = React.useDeferredValue(query);

  React.useEffect(() => {
    let cancelled = false;
    fetch("/search-index.json")
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<SearchEntry[]>;
      })
      .then((data) => {
        if (cancelled) return;
        setEntries(data);
        setFuse(new Fuse(data, fuseOptions));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const reference = parseReference(deferredQuery);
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
    const clean = deferredQuery.trim();
    if (clean.length < 2 || !fuse) return [];
    return fuse
      .search(clean)
      .map((result) => result.item)
      .filter((entry) => filter === "all" || entry.scripture === filter)
      .slice(0, 48);
  }, [deferredQuery, filter, fuse]);

  function open(entry: SearchEntry) {
    router.push(verseHref(entry.scripture, entry.path, entry.scripture === "hanuman-chalisa"));
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (directMatch) {
      open(directMatch);
      return;
    }
    if (results[0]) open(results[0]);
  }

  const showEmpty =
    !loading && deferredQuery.trim().length >= 2 && results.length === 0 && !directMatch;

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
      <div className="text-center">
        <p className="verse-label text-primary">Find a passage</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
          Search the library
        </h1>
        <p className="text-muted-foreground mx-auto mt-3 max-w-md text-sm leading-relaxed">
          Search Sanskrit, transliteration and translations across all four texts. Or type a
          reference like{" "}
          <button
            type="button"
            className="text-foreground decoration-border hover:decoration-primary font-mono underline underline-offset-2"
            onClick={() => setQuery("2.47")}
          >
            2.47
          </button>{" "}
          to go straight there.
        </p>
      </div>

      <form onSubmit={onSubmit} className="relative mt-8" role="search">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “duty”, “कर्म”, “self”, or 2.47"
          className="border-border bg-card h-14 rounded-xl pr-24 pl-12 font-serif text-base shadow-sm"
          aria-label="Search verses"
          autoComplete="off"
          spellCheck={false}
        />
        <div className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-1">
          {query ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X className="size-4" />
            </Button>
          ) : null}
          <Button type="submit" size="sm" className="gap-1.5">
            Go
            <CornerDownLeft className="size-3.5" />
          </Button>
        </div>
      </form>

      <div className="no-scrollbar mt-4 flex items-start gap-3 overflow-x-auto pb-1">
        <ToggleGroup
          type="single"
          value={filter}
          onValueChange={(value) => value && setFilter(value)}
          size="sm"
          className="w-max"
          aria-label="Filter by scripture"
        >
          <ToggleGroupItem value="all">All texts</ToggleGroupItem>
          {scriptures.map((scripture) => (
            <ToggleGroupItem key={scripture.slug} value={scripture.slug}>
              {scripture.title.replace(" Gita", "")}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {deferredQuery.trim().length < 2 ? (
        <div className="bg-card/50 mt-12 rounded-2xl border px-6 py-10 text-center">
          <Sparkles className="text-accent mx-auto size-5" />
          <p className="mt-3 font-serif text-lg font-semibold">Begin with a word or a feeling</p>
          <p className="text-muted-foreground mx-auto mt-1.5 max-w-sm text-xs leading-relaxed">
            The search reaches across original text, pronunciation and both translation languages.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {["duty", "कर्म", "self", "Rama", "fear", "2.47"].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground rounded-full border px-3 py-1.5 text-xs transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {loading ? (
        <div className="text-muted-foreground mt-10 flex items-center justify-center gap-2 py-12 text-xs">
          <Loader2 className="size-4 animate-spin" />
          Preparing 2,116 verses…
        </div>
      ) : null}

      {directMatch ? (
        <div className="mt-8">
          <p className="verse-label text-muted-foreground mb-2">Jump straight there</p>
          <button
            type="button"
            onClick={() => open(directMatch)}
            data-scripture={directMatch.scripture}
            className="group bg-card flex w-full items-center gap-4 rounded-xl border p-4 text-left shadow-sm transition-colors hover:border-[var(--scripture-accent)]/45"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[var(--scripture-soft)] font-serif text-sm font-semibold text-[var(--scripture-accent)]">
              {directMatch.path[0]}.{directMatch.path[1]}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{directMatch.reference}</span>
              <span className="text-muted-foreground mt-0.5 block text-xs">
                {directMatch.scriptureTitle}
              </span>
            </span>
            <ArrowRight className="text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      ) : null}

      {!loading && deferredQuery.trim().length >= 2 ? (
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-muted-foreground text-[11px]">
              {results.length} {results.length === 1 ? "result" : "results"}
              {filter !== "all" ? " in this text" : ""}
            </p>
            <p className="text-muted-foreground/70 text-[10px]">Best matches first</p>
          </div>

          <div className="space-y-3">
            {results.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => open(entry)}
                data-scripture={entry.scripture}
                className="group bg-card block w-full rounded-xl border p-5 text-left shadow-sm transition-colors hover:border-[var(--scripture-accent)]/45"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="verse-label text-[var(--scripture-accent)]">
                    {entry.reference}
                  </span>
                  <span className="text-muted-foreground text-[10px] tracking-wide uppercase">
                    {entry.scriptureTitle}
                  </span>
                </div>
                <p
                  lang={
                    entry.scripture === "bhagavad-gita" || entry.scripture === "ashtavakra-gita"
                      ? "sa"
                      : "awa"
                  }
                  className="font-sanskrit text-sanskrit mt-2.5 line-clamp-3 text-lg leading-[1.9] whitespace-pre-line"
                >
                  <Highlight text={entry.sanskrit} query={deferredQuery} />
                </p>
                {entry.transliteration ? (
                  <p className="text-muted-foreground mt-2 line-clamp-1 font-serif text-xs italic">
                    <Highlight text={entry.transliteration} query={deferredQuery} />
                  </p>
                ) : null}
                {entry.en || entry.hi ? (
                  <p className="text-foreground/80 mt-3 line-clamp-3 font-serif text-sm leading-relaxed">
                    <Highlight text={entry.en || entry.hi} query={deferredQuery} />
                  </p>
                ) : null}
              </button>
            ))}
          </div>

          {showEmpty ? (
            <div className="rounded-xl border border-dashed px-6 py-12 text-center">
              <p className="font-serif text-lg font-semibold">No verse found</p>
              <p className="text-muted-foreground mt-1.5 text-sm">
                Try a shorter phrase, a single word, or a reference like 2.47.
              </p>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
