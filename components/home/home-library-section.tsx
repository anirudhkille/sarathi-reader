import { ScriptureCard } from "@/components/scripture-card";
import type { ScriptureLibraryEntry } from "@/lib/types";

export function HomeLibrarySection({ library }: { library: ScriptureLibraryEntry[] }) {
  return (
    <section
      className="border-border/60 bg-secondary/20 border-y"
      aria-labelledby="library-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 max-w-xl">
          <h2
            id="library-heading"
            className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            The library
          </h2>
          <p className="text-muted-foreground mt-4 text-sm leading-relaxed sm:text-base">
            Read the Bhagavad Gita, Ashtavakra Gita, Hanuman Chalisa and Ramcharitmanas. Your place,
            settings and bookmarks stay on this device.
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
