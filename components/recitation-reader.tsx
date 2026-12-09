"use client";

import * as React from "react";
import { toast } from "sonner";
import { RecitationEnding } from "@/components/recitation-reader/recitation-ending";
import { RecitationToolbar } from "@/components/recitation-reader/recitation-toolbar";
import { RecitationVerse } from "@/components/recitation-reader/recitation-verse";
import { useActiveVerse } from "@/components/recitation-reader/use-active-verse";
import { useRecitationScroll } from "@/components/recitation-reader/use-recitation-scroll";
import { useReaderSettings } from "@/components/settings-provider";
import { useBookmarks, useProgress } from "@/lib/hooks";
import { saveLastRead, toggleBookmark } from "@/lib/storage";
import type { Verse } from "@/lib/types";
import { verseReference } from "@/lib/verse";
import { cn } from "@/lib/utils";

export function RecitationReader({
  slug,
  title,
  verses,
}: {
  slug: string;
  title: string;
  verses: Verse[];
}) {
  const { settings } = useReaderSettings();
  const { bookmarks } = useBookmarks();
  const { progress } = useProgress();
  const scroll = useRecitationScroll();
  const current = useActiveVerse(verses);
  const [recitation, setRecitation] = React.useState(false);
  const bookmarkedIds = React.useMemo(
    () => new Set(bookmarks.map((bookmark) => bookmark.id)),
    [bookmarks],
  );

  React.useEffect(() => {
    const verse = verses[current];
    if (!verse) return;
    saveLastRead({
      scripture: slug,
      path: verse.path,
      title,
      reference: verseReference(verse),
      updatedAt: Date.now(),
    });
  }, [current, slug, title, verses]);

  function bookmark(verse: Verse) {
    const reference = verseReference(verse);
    const added = toggleBookmark({
      id: verse.id,
      scripture: slug,
      path: verse.path,
      title: `${reference} · ${title}`,
      reference,
      sanskrit: verse.sanskrit,
      translation: verse.translations.en ?? verse.translations.hi ?? "",
      createdAt: Date.now(),
    });
    toast.success(added ? "Bookmarked" : "Bookmark removed");
  }

  const hasHindi = verses.some((verse) => verse.translations.hi);
  const readCount = Object.keys(progress.read).filter((id) => id.startsWith(`${slug}:`)).length;

  return (
    <div data-scripture={slug}>
      <RecitationToolbar
        playing={scroll.playing}
        speed={scroll.speed}
        current={current}
        total={verses.length}
        readCount={readCount}
        recitation={recitation}
        onToggle={scroll.toggle}
        onSpeedChange={scroll.setSpeed}
        onRecitationChange={() => setRecitation((value) => !value)}
      />

      <div className="mx-auto max-w-[42.5rem] px-5 py-10 sm:py-14">
        {settings.language === "hi" && !hasHindi ? (
          <p className="text-muted-foreground mb-8 rounded-lg border border-dashed px-4 py-3 text-xs">
            हिन्दी अनुवाद इस पाठ के लिए उपलब्ध नहीं है। अंग्रेज़ी अर्थ दिखाया जा रहा है।
          </p>
        ) : null}

        <div className={cn(recitation ? "space-y-16" : "space-y-12")}>
          {verses.map((verse, index) => (
            <RecitationVerse
              key={verse.id}
              verse={verse}
              index={index}
              recitation={recitation}
              bookmarked={bookmarkedIds.has(verse.id)}
              language="awa"
              showSanskrit={settings.showSanskrit}
              showTransliteration={settings.showTransliteration}
              translation={verse.translations[settings.language] || verse.translations.en || ""}
              onBookmark={() => bookmark(verse)}
            />
          ))}
        </div>

        <RecitationEnding />
      </div>
    </div>
  );
}
