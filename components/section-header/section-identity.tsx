import type { Chapter } from "@/lib/types";

export function SectionIdentity({
  sectionNative,
  chapter,
}: {
  sectionNative: string;
  chapter: Chapter;
}) {
  const showMeaning =
    chapter.meaning && chapter.meaning.toLowerCase() !== chapter.englishName.toLowerCase();

  return (
    <div className="flex items-start gap-4">
      <span
        className="font-serif text-4xl font-semibold tabular-nums"
        style={{ color: "var(--scripture-ink)" }}
        aria-hidden="true"
      >
        {String(chapter.number).padStart(2, "0")}
      </span>
      <div>
        <p className="font-sanskrit text-muted-foreground text-sm">{sectionNative}</p>
        <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
          {chapter.englishName}
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">
          {chapter.transliterated}
          {showMeaning ? `, ${chapter.meaning}` : ""}
        </p>
        <p className="font-sanskrit text-sanskrit mt-2 text-xl">{chapter.name}</p>
      </div>
    </div>
  );
}
