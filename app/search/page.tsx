import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchView } from "@/components/search-view";
import { getLibrary } from "@/lib/data";

export const metadata: Metadata = {
  title: "Search",
  description: "Search every verse across the Sarathi library.",
  alternates: { canonical: "/search" },
};

function SearchFallback() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="bg-muted mx-auto h-8 w-52 animate-pulse rounded-md" />
      <div className="bg-muted mt-8 h-14 animate-pulse rounded-xl" />
      <div className="mt-8 space-y-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-muted/60 h-32 animate-pulse rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  const scriptures = getLibrary().map(({ slug, title }) => ({ slug, title }));

  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchView scriptures={scriptures} />
    </Suspense>
  );
}
