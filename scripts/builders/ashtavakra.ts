import path from "node:path";
import type { Chapter, Verse } from "../../lib/types";
import { ASHTAVAKRA_NAMES, DATA, SOURCES } from "../data/config";
import { normaliseTranslation, normaliseWhitespace, readCache, writeJson } from "../data/io";
import type { BuildResult } from "../data/types";

type MetaRecord = Record<string, Record<string, string>>;

function createChapters(meta: MetaRecord): Chapter[] {
  return Object.entries(meta).map(([number, chapter], index) => ({
    number: Number(number),
    slug: String(number),
    name: ASHTAVAKRA_NAMES[index] ?? chapter.title,
    transliterated: chapter.title,
    englishName: chapter.subtitle,
    meaning: chapter.title,
    summary: chapter.synopsis,
    verseCount: 0,
  }));
}

function createVerses(
  sanskritRaw: Record<string, string>,
  translitRaw: Record<string, string>,
  englishRaw: Record<string, string>,
  hindiRaw: Record<string, string>,
) {
  const versesByChapter = new Map<number, Verse[]>();

  for (const [key, original] of Object.entries(sanskritRaw)) {
    const [chapterPart, versePart] = key.split(".");
    const chapterNumber = Number(chapterPart);
    const verseNumber = Number(versePart);
    if (!chapterNumber || !verseNumber) continue;

    const sanskrit = normaliseWhitespace(original);
    const en = normaliseTranslation(englishRaw[key]);
    const hi = normaliseTranslation(hindiRaw[key]);
    const verse: Verse = {
      id: `ashtavakra-gita:${chapterNumber}.${verseNumber}`,
      path: [String(chapterNumber), String(verseNumber)],
      type: "shloka",
      chapter: chapterNumber,
      verse: verseNumber,
      sanskrit,
      original: sanskrit,
      transliteration: normaliseWhitespace(translitRaw[key] ?? ""),
      translations: { ...(en ? { en } : {}), ...(hi ? { hi } : {}) },
      label: `Verse ${chapterNumber}.${verseNumber}`,
    };
    const list = versesByChapter.get(chapterNumber) ?? [];
    list.push(verse);
    versesByChapter.set(chapterNumber, list);
  }

  return versesByChapter;
}

export async function buildAshtavakra(): Promise<BuildResult> {
  const [meta, sanskritRaw, translitRaw, englishRaw, hindiRaw] = await Promise.all([
    readCache<MetaRecord>(SOURCES.ashtavakraChapters, "ashtavakra-chapters.json"),
    readCache<Record<string, string>>(SOURCES.ashtavakraSanskrit, "ashtavakra-sanskrit.json"),
    readCache<Record<string, string>>(
      SOURCES.ashtavakraTransliteration,
      "ashtavakra-transliteration.json",
    ),
    readCache<Record<string, string>>(SOURCES.ashtavakraEnglish, "ashtavakra-english.json"),
    readCache<Record<string, string>>(SOURCES.ashtavakraHindi, "ashtavakra-hindi.json"),
  ]);
  const chapters = createChapters(meta);
  const versesByChapter = createVerses(sanskritRaw, translitRaw, englishRaw, hindiRaw);

  for (const chapter of chapters) {
    const list = (versesByChapter.get(Number(chapter.number)) ?? []).sort(
      (a, b) => Number(a.verse) - Number(b.verse),
    );
    chapter.verseCount = list.length;
    versesByChapter.set(Number(chapter.number), list);
    await writeJson(path.join(DATA, "ashtavakra-gita", "verses", `${chapter.number}.json`), list);
  }

  await writeJson(path.join(DATA, "ashtavakra-gita", "chapters.json"), chapters, true);
  return { chapters, versesByChapter };
}
