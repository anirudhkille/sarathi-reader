import path from "node:path";
import type { Verse, VerseType } from "../../lib/types";
import { DATA, SOURCES } from "../data/config";
import { normaliseTranslation, normaliseWhitespace, readCache, writeJson } from "../data/io";
import type { BuildResult } from "../data/types";

function englishTranslation(entry: Record<string, unknown>) {
  const translations = Array.isArray(entry.translations)
    ? (entry.translations as Record<string, unknown>[])
    : [];
  const english = translations.find((item) => /english/i.test(String(item.translation_type ?? "")));
  return normaliseTranslation(String(english?.translation ?? ""));
}

function verseType(entry: Record<string, unknown>): VerseType {
  return String(entry.meter ?? "doha").toLowerCase() === "chaupai" ? "chaupai" : "doha";
}

function createVerse(entry: Record<string, unknown>): Verse {
  const id = Number(entry.id);
  const original = normaliseWhitespace(String(entry.verse ?? ""));
  const en = englishTranslation(entry);

  return {
    id: `hanuman-chalisa:${id}`,
    path: [String(id)],
    type: verseType(entry),
    verse: id,
    sanskrit: original,
    original,
    transliteration: normaliseWhitespace(String(entry.transliteration ?? "")),
    translations: en ? { en } : {},
    label: String(entry.position ?? `Verse ${id}`),
  };
}

export async function buildHanuman(): Promise<BuildResult> {
  const raw = await readCache<Record<string, unknown>[]>(SOURCES.hanuman, "hanuman-chalisa.json");
  const verses = raw
    .slice()
    .sort((a, b) => Number(a.id) - Number(b.id))
    .map(createVerse);

  await writeJson(path.join(DATA, "hanuman-chalisa", "chapters.json"), [], true);
  await writeJson(path.join(DATA, "hanuman-chalisa", "verses", "all.json"), verses);
  return { chapters: [], verses };
}
