import { VerseOfTheDay } from "@/components/verse-of-the-day";
import type { SearchEntry } from "@/lib/types";

export function HomeDailyVerse({ entry, date }: { entry: SearchEntry; date: Date }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16" aria-labelledby="daily-heading">
      <div className="mb-6">
        <h2 id="daily-heading" className="font-serif text-2xl font-semibold tracking-tight">
          Today’s verse
        </h2>
      </div>
      <VerseOfTheDay entry={entry} date={date} />
    </section>
  );
}
