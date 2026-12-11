import type { Metadata } from "next";
import { HomeDailyVerse } from "@/components/home/home-daily-verse";
import { HomeGitaSection } from "@/components/home/home-gita-section";
import { HomeHero } from "@/components/home/home-hero";
import { HomeLibrarySection } from "@/components/home/home-library-section";
import { getLibrary, getVerseOfDay } from "@/lib/data";

export const revalidate = 86_400;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const library = getLibrary();
  const gita = library.find((entry) => entry.slug === "bhagavad-gita");
  const { verse, date } = getVerseOfDay();
  if (!gita) return null;

  return (
    <div>
      <HomeHero verseCount={gita.totalVerses} />
      <HomeDailyVerse entry={verse} date={date} />
      <HomeLibrarySection library={library} />
      <HomeGitaSection gita={gita} />
    </div>
  );
}
