import { Sparkles } from "lucide-react";
import { VerseOfTheDay } from "@/components/verse-of-the-day";
import type { SearchEntry } from "@/lib/types";

export function HomeDailyVerse({ entry, date }: { entry: SearchEntry; date: Date }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:py-18" aria-labelledby="daily-heading">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="verse-label text-muted-foreground">A moment of stillness</p>
          <h2 id="daily-heading" className="mt-2 font-serif text-2xl font-semibold tracking-tight">
            Today’s verse
          </h2>
        </div>
        <Sparkles className="text-accent mb-1 size-5" strokeWidth={1.5} />
      </div>
      <VerseOfTheDay entry={entry} date={date} />
    </section>
  );
}
