"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { VerseCard } from "@/components/verse-card";
import { Button } from "@/components/ui/button";
import { verseHref } from "@/lib/routes";
import type { Verse } from "@/lib/types";

export function VerseList({
  slug,
  verses,
  lazyLimit,
  singlePage = false,
}: {
  slug: string;
  verses: Verse[];
  lazyLimit?: number;
  singlePage?: boolean;
}) {
  const [limit, setLimit] = React.useState(lazyLimit ?? verses.length);
  const visible = verses.slice(0, limit);
  const remaining = verses.length - visible.length;

  if (verses.length === 0) {
    return (
      <div className="text-muted-foreground rounded-xl border border-dashed px-6 py-12 text-center text-sm">
        Verses are being prepared for this section.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {visible.map((verse) => (
        <VerseCard
          key={verse.id}
          verse={verse}
          slug={slug}
          href={verseHref(slug, verse.path, singlePage)}
          dense={slug === "ramcharitmanas"}
        />
      ))}
      {remaining > 0 ? (
        <Button
          variant="outline"
          className="mt-2 w-full"
          onClick={() => setLimit((current) => current + 24)}
        >
          <ChevronDown className="size-4" />
          Show {Math.min(24, remaining)} more
          <span className="text-muted-foreground">({remaining} remaining)</span>
        </Button>
      ) : null}
    </div>
  );
}
