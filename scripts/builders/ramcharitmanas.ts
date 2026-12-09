import path from "node:path";
import type { Chapter, Verse } from "../../lib/types";
import { DATA, RAM_FILES, RAM_META } from "../data/config";
import { normaliseWhitespace, readCache, writeJson } from "../data/io";
import type { BuildResult } from "../data/types";

function createVerses(raw: Record<string, unknown>[], kandaNumber: number): Verse[] {
  return raw.map((entry, index) => {
    const original = normaliseWhitespace(String(entry.content ?? ""));
    const sourceNumber = String(entry["verse-number"] ?? index + 1);
    return {
      id: `ramcharitmanas:${kandaNumber}.${index + 1}`,
      path: [String(kandaNumber), String(index + 1)],
      type: "group",
      chapter: kandaNumber,
      verse: index + 1,
      sanskrit: original,
      original,
      translations: {},
      label: `Doha group ${sourceNumber}`,
    };
  });
}

export async function buildRamcharitmanas(): Promise<BuildResult> {
  const chapters: Chapter[] = [];
  const versesByChapter = new Map<number, Verse[]>();

  for (let index = 0; index < RAM_FILES.length; index += 1) {
    const file = RAM_FILES[index];
    const kandaNumber = index + 1;
    const raw = await readCache<Record<string, unknown>[]>(
      `https://raw.githubusercontent.com/WirelessAlien/Ramcharitmanas/main/main/data/verses/${file}.json`,
      `ram-${file}.json`,
    );
    const verses = createVerses(raw, kandaNumber);
    chapters.push({ ...RAM_META[index], verseCount: verses.length });
    versesByChapter.set(kandaNumber, verses);
    await writeJson(path.join(DATA, "ramcharitmanas", "verses", `${kandaNumber}.json`), verses);
  }

  await writeJson(path.join(DATA, "ramcharitmanas", "chapters.json"), chapters, true);
  return { chapters, versesByChapter };
}
