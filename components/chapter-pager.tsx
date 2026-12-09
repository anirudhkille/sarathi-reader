import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { sectionHref } from "@/lib/routes";
import type { Chapter } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ChapterPager({
  slug,
  previous,
  next,
  sectionLabel = "Chapter",
}: {
  slug: string;
  previous: Chapter | null;
  next: Chapter | null;
  sectionLabel?: string;
}) {
  return (
    <nav
      aria-label={`${sectionLabel} navigation`}
      className="bg-background/90 sticky bottom-3 z-30 mt-10 flex items-stretch gap-2 rounded-xl border p-2 shadow-sm backdrop-blur-lg"
    >
      {previous ? (
        <Link
          href={sectionHref(slug, previous.number)}
          className="group hover:bg-muted flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors"
        >
          <ArrowLeft className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
          <span className="min-w-0">
            <span className="text-muted-foreground block text-[10px] tracking-wide uppercase">
              Previous
            </span>
            <span className="block truncate text-xs font-medium">
              {sectionLabel} {previous.number} · {previous.englishName}
            </span>
          </span>
        </Link>
      ) : (
        <span className="flex-1" />
      )}
      {next ? (
        <Link
          href={sectionHref(slug, next.number)}
          className={cn(
            "group hover:bg-muted flex min-w-0 flex-1 items-center justify-end gap-2.5 rounded-lg px-2.5 py-2 text-right transition-colors",
          )}
        >
          <span className="min-w-0">
            <span className="text-muted-foreground block text-[10px] tracking-wide uppercase">
              Next
            </span>
            <span className="block truncate text-xs font-medium">
              {sectionLabel} {next.number} · {next.englishName}
            </span>
          </span>
          <ArrowRight className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : (
        <span className="flex-1" />
      )}
    </nav>
  );
}
