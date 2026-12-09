import type { Chapter } from "@/lib/types";

export function SectionIdentity({
  sectionLabel,
  sectionNative,
  chapter,
}: {
  sectionLabel: string;
  sectionNative: string;
  chapter: Chapter;
}) {
  const showMeaning =
    chapter.meaning && chapter.meaning.toLowerCase() !== chapter.englishName.toLowerCase();

  return (
    <div className="flex items-start gap-4 sm:gap-5">
      <span
        className="flex size-14 shrink-0 items-center justify-center rounded-full font-serif text-xl font-semibold tabular-nums sm:size-16 sm:text-2xl"
        style={{ backgroundColor: "var(--scripture-soft)", color: "var(--scripture-accent)" }}
        aria-hidden="true"
      >
        {String(chapter.number).padStart(2, "0")}
      </span>
      <div>
        <p className="verse-label text-[var(--scripture-accent)]">
          {sectionLabel} {chapter.number}
          <span className="font-sanskrit text-muted-foreground ml-2 tracking-normal normal-case">
            {sectionNative}
          </span>
        </p>
        <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
          {chapter.englishName}
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">
          {chapter.transliterated}
          {showMeaning ? ` · ${chapter.meaning}` : ""}
        </p>
        <p className="font-sanskrit text-sanskrit mt-2 text-xl">{chapter.name}</p>
      </div>
    </div>
  );
}
