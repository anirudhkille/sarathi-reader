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
      className="group bg-card relative flex flex-col overflow-hidden rounded-xl border p-5 shadow-sm transition-colors duration-300 hover:border-[var(--scripture-accent)]/45 focus-visible:border-[var(--scripture-accent)] sm:p-6"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 opacity-70"
        style={{
          background: "linear-gradient(90deg, var(--scripture-accent), transparent 80%)",
        }}
      />
      <div className="flex items-start justify-between gap-4">
        <span
          className="rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase"
          style={{
            background: "var(--scripture-soft)",
            color: "var(--scripture-accent)",
          }}
        >
          {scripture.tradition}
        </span>
        <ArrowRight className="text-muted-foreground/40 size-4 -translate-x-1 transition-all duration-300 group-hover:translate-x-0 group-hover:text-[var(--scripture-accent)]" />
      </div>

      <div className={featured ? "mt-6" : "mt-5"}>
        <p className="font-sanskrit text-sm text-[var(--scripture-accent)]">
          {scripture.nativeTitle}
        </p>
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
          {scripture.author} · {scripture.structure.sectionPlural}
        </p>
        <p className="text-muted-foreground mt-3 line-clamp-3 text-sm leading-relaxed">
          {scripture.description}
        </p>
      </div>

      <div className="text-muted-foreground mt-auto flex items-center gap-3 pt-5 text-[11px]">
        <span>{scripture.totalVerses.toLocaleString("en-IN")} verses</span>
        <span className="bg-muted-foreground/40 size-0.5 rounded-full" />
        <span>
          {scripture.sectionCount}{" "}
          {scripture.sectionCount === 1
            ? "section"
            : scripture.structure.sectionPlural.toLowerCase()}
        </span>
      </div>
    </Link>
  );
}
