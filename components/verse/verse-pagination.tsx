import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { VerseNavigation } from "@/lib/types";

const cardClass =
  "group bg-card hover:border-primary/40 flex min-w-0 items-center gap-3 rounded-xl border p-4 shadow-sm transition-colors";

export function VersePagination({
  previous,
  next,
}: {
  previous: VerseNavigation | null;
  next: VerseNavigation | null;
}) {
  return (
    <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Previous and next verse">
      {previous ? (
        <Link href={previous.href} className={cardClass}>
          <ChevronLeft className="text-muted-foreground size-5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
          <DirectionLabel
            direction="Previous"
            label={previous.label}
            sublabel={previous.sublabel}
          />
        </Link>
      ) : (
        <div className="text-muted-foreground hidden rounded-xl border border-dashed p-4 text-xs sm:flex sm:items-center sm:justify-center">
          Beginning of this text
        </div>
      )}
      {next ? (
        <Link href={next.href} className={`${cardClass} justify-end text-right sm:col-start-2`}>
          <DirectionLabel
            direction="Next"
            label={next.label}
            sublabel={next.sublabel}
            align="right"
          />
          <ChevronRight className="text-muted-foreground size-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : (
        <div className="text-muted-foreground hidden rounded-xl border border-dashed p-4 text-xs sm:flex sm:items-center sm:justify-center">
          End of this text
        </div>
      )}
    </nav>
  );
}

function DirectionLabel({
  direction,
  label,
  sublabel,
  align = "left",
}: {
  direction: string;
  label: string;
  sublabel: string;
  align?: "left" | "right";
}) {
  return (
    <span className={`min-w-0 ${align === "right" ? "text-right" : "text-left"}`}>
      <span className="text-muted-foreground block text-[10px] tracking-[0.12em] uppercase">
        {direction}
      </span>
      <span className="mt-1 block truncate text-sm font-medium">{label}</span>
      <span className="text-muted-foreground block truncate text-[11px]">{sublabel}</span>
    </span>
  );
}
