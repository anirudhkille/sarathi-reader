import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ScriptureLibraryEntry } from "@/lib/types";

export function ScriptureCard({
  scripture,
  featured = false,
}: {
  scripture: ScriptureLibraryEntry;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/${scripture.slug}`}
      data-scripture={scripture.slug}
      className="content-auto group bg-card relative flex flex-col rounded-xl border p-6 transition-colors duration-200 ease-out hover:border-[var(--scripture-accent)]/45 focus-visible:border-[var(--scripture-accent)]"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-xs font-medium text-[var(--scripture-ink)]">
          {scripture.tradition}
        </span>
        <ArrowRight className="text-muted-foreground/40 size-4 -translate-x-1 transition-[color,transform] duration-200 ease-out group-hover:translate-x-0 group-hover:text-[var(--scripture-ink)]" />
      </div>

      <div className={featured ? "mt-6" : "mt-4"}>
        <p className="font-sanskrit text-sm text-[var(--scripture-ink)]">{scripture.nativeTitle}</p>
        <h3
          className={
            featured
              ? "mt-2 font-serif text-2xl font-semibold tracking-tight"
              : "mt-2 font-serif text-xl font-semibold tracking-tight"
          }
        >
          {scripture.title}
        </h3>
        <p className="text-muted-foreground mt-1 text-xs">
          {scripture.author}
          {scripture.singlePage ? "" : `, ${scripture.structure.sectionPlural.toLowerCase()}`}
        </p>
        <p className="text-muted-foreground mt-3 line-clamp-3 text-sm leading-relaxed">
          {scripture.description}
        </p>
      </div>

      <div className="text-muted-foreground mt-auto pt-5 text-[11px]">
        {scripture.totalVerses.toLocaleString("en-IN")} verses
        {scripture.sectionCount > 1
          ? `, ${scripture.sectionCount} ${scripture.structure.sectionPlural.toLowerCase()}`
          : ""}
      </div>
    </Link>
  );
}
