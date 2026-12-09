import path from "node:path";
import { translationConfig } from "../../lib/translations";
import type { Chapter, Verse } from "../../lib/types";
import { DATA, SOURCES } from "../data/config";
import {
  cleanGitaSanskrit,
  normaliseTranslation,
  normaliseWhitespace,
  readCache,
  writeJson,
} from "../data/io";
import type { BuildResult } from "../data/types";

type RawRecord = Record<string, unknown>;

function groupTranslations(raw: RawRecord[]) {
  const grouped = new Map<number, RawRecord[]>();
  for (const translation of raw) {
    const id = Number(translation.verse_id);
    const list = grouped.get(id) ?? [];
    list.push(translation);
    grouped.set(id, list);
  }
  return grouped;
}

function findTranslation(grouped: Map<number, RawRecord[]>, verseId: number, author?: string) {
  if (!author) return "";
  const found = (grouped.get(verseId) ?? []).find(
    (translation) => translation.authorName === author,
  );
  return normaliseTranslation(found ? String(found.description ?? "") : "");
}

function firstTranslation(
  grouped: Map<number, RawRecord[]>,
  verseId: number,
  authors: (string | undefined)[],
) {
  for (const author of authors) {
    const translation = findTranslation(grouped, verseId, author);
    if (translation) return translation;
  }
  return "";
}

function createChapters(raw: RawRecord[]): Chapter[] {
  return raw.map((chapter) => ({
    number: Number(chapter.chapter_number),
    slug: String(chapter.chapter_number),
    name: String(chapter.name ?? ""),
    transliterated: String(chapter.name_transliterated ?? ""),
    englishName: String(chapter.name_translation ?? ""),
    meaning: String(chapter.name_meaning ?? ""),
    summary: normaliseWhitespace(String(chapter.chapter_summary ?? "")),
    summaryHi: normaliseWhitespace(String(chapter.chapter_summary_hindi ?? "")),
    verseCount: 0,
  }));
}

function createVerse(raw: RawRecord, grouped: Map<number, RawRecord[]>): Verse {
  const chapterNumber = Number(raw.chapter_number);
  const verseNumber = Number(raw.verse_number);
  const id = Number(raw.id);
  const config = translationConfig["bhagavad-gita"];
  const sanskrit = cleanGitaSanskrit(String(raw.text ?? ""), chapterNumber, verseNumber);
  const en = firstTranslation(grouped, id, [
    config.en?.name,
    "Swami Sivananda",
    "Shri Purohit Swami",
  ]);
  const hi = firstTranslation(grouped, id, [
    config.hi?.name,
    "Swami Tejomayananda",
    "Swami Ramsukhdas",
  ]);

  return {
    id: `bhagavad-gita:${chapterNumber}.${verseNumber}`,
    path: [String(chapterNumber), String(verseNumber)],
    type: "shloka",
    chapter: chapterNumber,
    verse: verseNumber,
    sanskrit,
    original: sanskrit,
    transliteration: normaliseWhitespace(String(raw.transliteration ?? "")),
    wordMeanings: normaliseWhitespace(String(raw.word_meanings ?? "")),
    translations: { ...(en ? { en } : {}), ...(hi ? { hi } : {}) },
    label: `Verse ${chapterNumber}.${verseNumber}`,
  };
}

export async function buildGita(): Promise<BuildResult> {
  const [chaptersRaw, versesRaw, translationsRaw] = await Promise.all([
    readCache<RawRecord[]>(SOURCES.gitaChapters, "gita-chapters.json"),
    readCache<RawRecord[]>(SOURCES.gitaVerses, "gita-verses.json"),
    readCache<RawRecord[]>(SOURCES.gitaTranslations, "gita-translations.json"),
  ]);
  const grouped = groupTranslations(translationsRaw);
  const chapters = createChapters(chaptersRaw);
  const versesByChapter = new Map<number, Verse[]>();

  for (const raw of versesRaw) {
    const verse = createVerse(raw, grouped);
    const chapterNumber = Number(verse.chapter);
    const list = versesByChapter.get(chapterNumber) ?? [];
    list.push(verse);
    versesByChapter.set(chapterNumber, list);
  }

  for (const chapter of chapters) {
    const list = (versesByChapter.get(Number(chapter.number)) ?? []).sort(
      (a, b) => Number(a.verse) - Number(b.verse),
    );
    chapter.verseCount = list.length;
    versesByChapter.set(Number(chapter.number), list);
    await writeJson(path.join(DATA, "bhagavad-gita", "verses", `${chapter.number}.json`), list);
    await writeJson(path.join(DATA, "verses", `${chapter.number}.json`), list);
  }

  await writeJson(path.join(DATA, "bhagavad-gita", "chapters.json"), chapters, true);
  await writeJson(path.join(DATA, "chapters.json"), chapters, true);
  return { chapters, versesByChapter };
}
