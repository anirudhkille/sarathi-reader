import { ScriptureCard } from "@/components/scripture-card";
import type { ScriptureLibraryEntry } from "@/lib/types";

export function HomeLibrarySection({ library }: { library: ScriptureLibraryEntry[] }) {
  return (
    <section
      className="border-border/60 bg-secondary/20 border-y"
      aria-labelledby="library-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        <div className="mb-8 max-w-xl">
          <p className="verse-label text-primary-ink">The library</p>
          <h2
            id="library-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            One quiet reader.
            <br />
            Four sacred journeys.
          </h2>
          <p className="text-muted-foreground mt-4 text-sm leading-relaxed sm:text-base">
            Begin with the Gita, then wander into non-dual inquiry, devotional courage, and the
            story of Rama. Every text keeps your place, preferences and bookmarks.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {library.map((scripture) => (
            <ScriptureCard key={scripture.slug} scripture={scripture} />
          ))}
        </div>
      </div>
    </section>
  );
}
