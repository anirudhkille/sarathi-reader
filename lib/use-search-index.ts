"use client";

import * as React from "react";
import type { SearchEntry } from "@/lib/types";

export function useSearchIndex(enabled = true) {
  const [entries, setEntries] = React.useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    if (!enabled || entries || failed) return;
    let cancelled = false;

    fetch("/search-index.json")
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<SearchEntry[]>;
      })
      .then((data) => {
        if (!cancelled) setEntries(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, entries, failed]);

  return {
    entries,
    loading: enabled && !entries && !failed,
    failed,
  };
}
