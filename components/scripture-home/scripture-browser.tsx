import { Languages, ScrollText } from "lucide-react";
import { ChapterGrid } from "@/components/chapter-grid";
import type { ScriptureLibraryEntry } from "@/lib/types";

export function ScriptureBrowser({ entry }: { entry: ScriptureLibraryEntry }) {
  return (
    <section
      id={entry.structure.sectionPlural.toLowerCase()}
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-14 sm:py-18"
      aria-labelledby="sections-heading"
    >
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="verse-label text-[var(--scripture-accent)]">
            {entry.structure.sectionNative} · {entry.structure.sectionPlural}
          </p>
          <h2
            id="sections-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight"
          >
            Choose your place
          </h2>
        </div>
        <p className="text-muted-foreground max-w-sm text-xs leading-relaxed">
          Progress is saved on this device only. You can begin anywhere and return without creating
          an account.
        </p>
      </div>

      <ChapterGrid
        slug={entry.slug}
        chapters={entry.chapters}
        sectionLabel={entry.structure.section}
        sectionNative={entry.structure.sectionNative}
      />

      {entry.slug === "ramcharitmanas" ? <TranslationNote /> : null}
      <SourceNote entry={entry} />
    </section>
  );
}

function TranslationNote() {
  return (
    <div className="bg-secondary/30 mt-8 flex items-start gap-3 rounded-xl border border-dashed px-4 py-3.5">
      <Languages className="text-muted-foreground mt-0.5 size-4 shrink-0" />
      <p className="text-muted-foreground text-xs leading-relaxed">
        The Ramcharitmanas is presented in its original Awadhi. The dataset does not yet include a
        complete English or Hindi prose translation, so each doha group is shown with its original
        text.
      </p>
    </div>
  );
}

function SourceNote({ entry }: { entry: ScriptureLibraryEntry }) {
  return (
    <div className="bg-card/50 mt-12 flex items-start gap-3 rounded-xl border px-4 py-3.5">
      <ScrollText className="mt-0.5 size-4 shrink-0 text-[var(--scripture-accent)]" />
      <p className="text-muted-foreground text-xs leading-relaxed">
        Source:{" "}
        <a
          href={entry.source.url}
          target="_blank"
          rel="noreferrer"
          className="decoration-border hover:text-foreground underline underline-offset-2"
        >
          {entry.source.label}
        </a>
        . {entry.source.license}. Translation credits appear beneath each verse.
      </p>
    </div>
  );
}
