import { scriptures } from "../../lib/scriptures";
import type { Chapter, ScriptureLibraryEntry, SearchEntry, Verse } from "../../lib/types";
import { searchReference } from "../data/io";
import type { BuildResults } from "../data/types";

function toSearchEntry(meta: ScriptureLibraryEntry, verse: Verse, reference: string): SearchEntry {
  return {
    id: verse.id,
    scripture: meta.slug,
    scriptureTitle: meta.title,
    path: verse.path,
    reference,
    label: verse.label ?? reference,
    sanskrit: verse.original,
    transliteration: verse.transliteration ?? "",
    en: verse.translations.en ?? "",
    hi: verse.translations.hi ?? "",
    type: verse.type,
  };
}

function singlePageEntries(meta: ScriptureLibraryEntry, results: BuildResults) {
  return (results[meta.slug]?.verses ?? []).map((verse) =>
    toSearchEntry(meta, verse, `${meta.title} · ${verse.label ?? "Verse"}`),
  );
}

function sectionEntries(meta: ScriptureLibraryEntry, chapter: Chapter, results: BuildResults) {
  return (results[meta.slug]?.versesByChapter?.get(Number(chapter.number)) ?? []).map((verse) =>
    toSearchEntry(meta, verse, searchReference(meta.title, chapter, verse)),
  );
}

export function buildLibrary(results: BuildResults): ScriptureLibraryEntry[] {
  return scriptures.map((meta) => {
    const result = results[meta.slug];
    const chapters = result?.chapters ?? [];
    const totalVerses = meta.singlePage
      ? (result?.verses?.length ?? 0)
      : chapters.reduce((sum, chapter) => sum + chapter.verseCount, 0);
    return { ...meta, chapters, sectionCount: chapters.length, totalVerses };
  });
}

export function buildSearchIndex(library: ScriptureLibraryEntry[], results: BuildResults) {
  return library.flatMap((meta) => {
    if (meta.singlePage) return singlePageEntries(meta, results);
    return meta.chapters.flatMap((chapter) => sectionEntries(meta, chapter, results));
  });
}
