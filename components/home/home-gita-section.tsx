import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChapterGrid } from "@/components/chapter-grid";
import type { ScriptureLibraryEntry } from "@/lib/types";

export function HomeGitaSection({ gita }: { gita: ScriptureLibraryEntry }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16" aria-labelledby="chapters-heading">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <h2
            id="chapters-heading"
            className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            The eighteen chapters
          </h2>
          <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
            The complete Bhagavad Gita in eighteen chapters. Choose a chapter or begin at 1.1.
          </p>
        </div>
        <Link
          href="/bhagavad-gita"
          className="group text-primary-ink inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
        >
          Open the Bhagavad Gita
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <ChapterGrid slug={gita.slug} chapters={gita.chapters} />
    </section>
  );
}
