import fs from "node:fs/promises";
import path from "node:path";
import { scriptures } from "../lib/scriptures";
import { translationConfig } from "../lib/translations";
import type { Chapter, ScriptureLibraryEntry, SearchEntry, Verse, VerseType } from "../lib/types";

const ROOT = process.cwd();
const CACHE = path.join(ROOT, ".cache", "sources");
const DATA = path.join(ROOT, "data");
const PUBLIC = path.join(ROOT, "public");

const SOURCES = {
  gitaChapters: "https://raw.githubusercontent.com/gita/gita/main/data/chapters.json",
  gitaVerses: "https://raw.githubusercontent.com/gita/gita/main/data/verse.json",
  gitaTranslations: "https://raw.githubusercontent.com/gita/gita/main/data/translation.json",
  ashtavakraChapters:
    "https://raw.githubusercontent.com/dhrmaorg/ashtavakra_gita/master/chapters/en.json",
  ashtavakraSanskrit:
    "https://raw.githubusercontent.com/dhrmaorg/ashtavakra_gita/master/source/sa.json",
  ashtavakraTransliteration:
    "https://raw.githubusercontent.com/dhrmaorg/ashtavakra_gita/master/transliteration/en.json",
  ashtavakraEnglish:
    "https://raw.githubusercontent.com/dhrmaorg/ashtavakra_gita/master/translation/johnhenryrichards_en.json",
  ashtavakraHindi:
    "https://raw.githubusercontent.com/dhrmaorg/ashtavakra_gita/master/translation/vedicscripturesinc_hi.json",
  hanuman:
    "https://raw.githubusercontent.com/anonatul/hanuman-chalisa-api/main/data/hanumanChalisa.json",
} as const;

const RAM_FILES = [
  "balkanda",
  "ayodhyakanda",
  "aranyakanda",
  "kishkindhakanda",
  "sundarkanda",
  "lankakanda",
  "uttarakanda",
] as const;

const RAM_META: Omit<Chapter, "verseCount">[] = [
  {
    number: 1,
    slug: "bala-kanda",
    name: "बालकाण्ड",
    transliterated: "Bāla Kāṇḍa",
    englishName: "The Book of Childhood",
    meaning: "Rama's birth and childhood",
    summary:
      "The sage Valmiki composes the Ramayana, Narada narrates Rama's story, and the child Rama grows up in Ayodhya before breaking Shiva's bow and marrying Sita.",
  },
  {
    number: 2,
    slug: "ayodhya-kanda",
    name: "अयोध्याकाण्ड",
    transliterated: "Ayodhyā Kāṇḍa",
    englishName: "The Book of Ayodhya",
    meaning: "Exile and separation",
    summary:
      "Preparations for Rama's coronation turn to sorrow when Kaikeyi claims her boons. Rama, Sita and Lakshmana leave for the forest, and King Dasharatha passes away.",
  },
  {
    number: 3,
    slug: "aranya-kanda",
    name: "अरण्यकाण्ड",
    transliterated: "Araṇya Kāṇḍa",
    englishName: "The Book of the Forest",
    meaning: "Life in the forest",
    summary:
      "The exiles wander the forest, meet sages and demons, and settle at Panchavati. Shurpanakha's humiliation leads to the abduction of Sita by Ravana.",
  },
  {
    number: 4,
    slug: "kishkindha-kanda",
    name: "किष्किन्धाकाण्ड",
    transliterated: "Kiṣkindhā Kāṇḍa",
    englishName: "The Book of Kishkindha",
    meaning: "Alliance with the vanaras",
    summary:
      "Rama meets Hanuman and Sugriva, helps Sugriva regain his kingdom, and the vanara armies are sent in every direction to search for Sita.",
  },
  {
    number: 5,
    slug: "sundara-kanda",
    name: "सुन्दरकाण्ड",
    transliterated: "Sundara Kāṇḍa",
    englishName: "The Beautiful Book",
    meaning: "Hanuman's journey to Lanka",
    summary:
      "Hanuman crosses the ocean, finds Sita in Lanka, delivers Rama's ring and message, and returns with news that fills the waiting army with hope.",
  },
  {
    number: 6,
    slug: "lanka-kanda",
    name: "लङ्काकाण्ड",
    transliterated: "Laṅkā Kāṇḍa",
    englishName: "The Book of Lanka",
    meaning: "War and victory",
    summary:
      "The armies reach Lanka. After diplomacy fails, a great war unfolds, Ravana is defeated, and Sita is reunited with Rama.",
  },
  {
    number: 7,
    slug: "uttara-kanda",
    name: "उत्तरकाण्ड",
    transliterated: "Uttara Kāṇḍa",
    englishName: "The Book of Return",
    meaning: "Return and aftermath",
    summary:
      "Rama returns to Ayodhya and is crowned. The final kanda gathers the aftermath of the epic, the poet's closing prayers, and the fruits of reciting the Manas.",
  },
];

const ASHTAVAKRA_NAMES = [
  "साक्षी",
  "आश्चर्य",
  "आत्माद्वैत",
  "सर्वात्मा",
  "लय",
  "प्रकृतेः परः",
  "शान्त",
  "मोक्ष",
  "निर्वेद",
  "वैराग्य",
  "चिद्रूप",
  "स्वभाव",
  "यथासुखम्",
  "ईश्वर",
  "तत्त्वम्",
  "स्वास्थ्य",
  "कैवल्य",
  "जीवन्मुक्ति",
  "स्वमहिमा",
  "अकिञ्चनभाव",
];

type Json = Record<string, unknown> | unknown[];

async function readCache<T = Json>(url: string, key: string): Promise<T> {
  await fs.mkdir(CACHE, { recursive: true });
  const file = path.join(CACHE, key);
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as T;
  } catch {
    // Cache miss or an old partial file. Download it once.
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not download ${url}: ${response.status}`);
  }
  const text = await response.text();
  await fs.writeFile(file, text);
  return JSON.parse(text) as T;
}

async function writeJson(file: string, value: unknown, pretty = false) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, pretty ? 2 : 0) + "\n");
}

function normaliseWhitespace(text: string) {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function cleanGitaSanskrit(text: string, chapter: number, verse: number) {
  const marker = new RegExp(`\\.?\\s*।।\\s*${chapter}\\.${verse}\\s*।।\\s*$`);
  return normaliseWhitespace(text.replace(marker, "").replace(/।।\s*$/g, ""));
}

function normaliseTranslation(text?: string) {
  if (!text) return "";
  const cleaned = normaliseWhitespace(text.replace(/^।।\s*[\d.]+\s*।।\s*/, ""));
  if (/^no translation$/i.test(cleaned) || /^\s*$/.test(cleaned)) return "";
  return cleaned;
}

function searchReference(
  scriptureTitle: string,
  chapter: Chapter | undefined,
  verse: Verse,
  singlePage = false,
) {
  if (singlePage) return `${scriptureTitle} · ${verse.label ?? "Verse"}`;
  if (!chapter) return scriptureTitle;
  if (chapter.number && verse.verse !== undefined) {
    return `${chapter.name || chapter.englishName} ${chapter.number}.${verse.verse}`;
  }
  return `${scriptureTitle} · ${verse.label ?? verse.id}`;
}

async function buildGita() {
  const [chaptersRaw, versesRaw, translationsRaw] = await Promise.all([
    readCache<Record<string, unknown>[]>(SOURCES.gitaChapters, "gita-chapters.json"),
    readCache<Record<string, unknown>[]>(SOURCES.gitaVerses, "gita-verses.json"),
    readCache<Record<string, unknown>[]>(SOURCES.gitaTranslations, "gita-translations.json"),
  ]);

  const config = translationConfig["bhagavad-gita"];
  const translationsByVerse = new Map<number, Record<string, unknown>[]>();
  for (const translation of translationsRaw) {
    const id = Number(translation.verse_id);
    const list = translationsByVerse.get(id) ?? [];
    list.push(translation);
    translationsByVerse.set(id, list);
  }

  const findTranslation = (verseId: number, author?: string) => {
    if (!author) return "";
    const found = (translationsByVerse.get(verseId) ?? []).find(
      (translation) =>
        translation.authorName === author &&
        normaliseTranslation(String(translation.description ?? "")).length > 0,
    );
    return normaliseTranslation(found ? String(found.description) : "");
  };

  const chapters: Chapter[] = chaptersRaw.map((chapter) => ({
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

  const versesByChapter = new Map<number, Verse[]>();

  for (const raw of versesRaw) {
    const chapterNumber = Number(raw.chapter_number);
    const verseNumber = Number(raw.verse_number);
    const id = Number(raw.id);
    const sanskrit = cleanGitaSanskrit(String(raw.text ?? ""), chapterNumber, verseNumber);
    const en =
      findTranslation(id, config.en?.name) ||
      findTranslation(id, "Swami Sivananda") ||
      findTranslation(id, "Shri Purohit Swami");
    const hi =
      findTranslation(id, config.hi?.name) ||
      findTranslation(id, "Swami Tejomayananda") ||
      findTranslation(id, "Swami Ramsukhdas");

    const verse: Verse = {
      id: `bhagavad-gita:${chapterNumber}.${verseNumber}`,
      path: [String(chapterNumber), String(verseNumber)],
      type: "shloka",
      chapter: chapterNumber,
      verse: verseNumber,
      sanskrit,
      original: sanskrit,
      transliteration: normaliseWhitespace(String(raw.transliteration ?? "")),
      wordMeanings: normaliseWhitespace(String(raw.word_meanings ?? "")),
      translations: {
        ...(en ? { en } : {}),
        ...(hi ? { hi } : {}),
      },
      label: `Verse ${chapterNumber}.${verseNumber}`,
    };

    const list = versesByChapter.get(chapterNumber) ?? [];
    list.push(verse);
    versesByChapter.set(chapterNumber, list);
  }

  for (const chapter of chapters) {
    const list = versesByChapter.get(Number(chapter.number)) ?? [];
    list.sort((a, b) => Number(a.verse) - Number(b.verse));
    chapter.verseCount = list.length;
    versesByChapter.set(Number(chapter.number), list);
    await writeJson(path.join(DATA, "bhagavad-gita", "verses", `${chapter.number}.json`), list);
    // Backwards-compatible paths from the original data brief.
    await writeJson(path.join(DATA, "verses", `${chapter.number}.json`), list);
  }

  await writeJson(path.join(DATA, "bhagavad-gita", "chapters.json"), chapters, true);
  await writeJson(path.join(DATA, "chapters.json"), chapters, true);
  return { chapters, versesByChapter };
}

async function buildAshtavakra() {
  const [chapterMeta, sanskritRaw, translitRaw, englishRaw, hindiRaw] = await Promise.all([
    readCache<Record<string, Record<string, string>>>(
      SOURCES.ashtavakraChapters,
      "ashtavakra-chapters.json",
    ),
    readCache<Record<string, string>>(SOURCES.ashtavakraSanskrit, "ashtavakra-sanskrit.json"),
    readCache<Record<string, string>>(
      SOURCES.ashtavakraTransliteration,
      "ashtavakra-transliteration.json",
    ),
    readCache<Record<string, string>>(SOURCES.ashtavakraEnglish, "ashtavakra-english.json"),
    readCache<Record<string, string>>(SOURCES.ashtavakraHindi, "ashtavakra-hindi.json"),
  ]);

  const chapters: Chapter[] = Object.entries(chapterMeta).map(([number, meta], index) => ({
    number: Number(number),
    slug: String(number),
    name: ASHTAVAKRA_NAMES[index] ?? meta.title,
    transliterated: meta.title,
    englishName: meta.subtitle,
    meaning: meta.title,
    summary: meta.synopsis,
    verseCount: 0,
  }));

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
      translations: {
        ...(en ? { en } : {}),
        ...(hi ? { hi } : {}),
      },
      label: `Verse ${chapterNumber}.${verseNumber}`,
    };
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
    await writeJson(path.join(DATA, "ashtavakra-gita", "verses", `${chapter.number}.json`), list);
  }

  await writeJson(path.join(DATA, "ashtavakra-gita", "chapters.json"), chapters, true);
  return { chapters, versesByChapter };
}

async function buildHanuman() {
  const raw = await readCache<Record<string, unknown>[]>(SOURCES.hanuman, "hanuman-chalisa.json");

  const verses: Verse[] = raw
    .slice()
    .sort((a, b) => Number(a.id) - Number(b.id))
    .map((entry) => {
      const id = Number(entry.id);
      const original = normaliseWhitespace(String(entry.verse ?? ""));
      const translations = Array.isArray(entry.translations)
        ? (entry.translations as Record<string, unknown>[])
        : [];
      const en = normaliseTranslation(
        String(
          translations.find((item) => /english/i.test(String(item.translation_type ?? "")))
            ?.translation ?? "",
        ),
      );
      const type = String(entry.meter ?? "doha").toLowerCase() as VerseType;
      return {
        id: `hanuman-chalisa:${id}`,
        path: [String(id)],
        type: type === "chaupai" ? "chaupai" : type === "doha" ? "doha" : "doha",
        verse: id,
        sanskrit: original,
        original,
        transliteration: normaliseWhitespace(String(entry.transliteration ?? "")),
        translations: en ? { en } : {},
        label: String(entry.position ?? `Verse ${id}`),
      } satisfies Verse;
    });

  await writeJson(path.join(DATA, "hanuman-chalisa", "chapters.json"), [], true);
  await writeJson(path.join(DATA, "hanuman-chalisa", "verses", "all.json"), verses);
  return { chapters: [] as Chapter[], verses };
}

async function buildRamcharitmanas() {
  const chapters: Chapter[] = [];
  const versesByChapter = new Map<number, Verse[]>();

  for (let index = 0; index < RAM_FILES.length; index += 1) {
    const file = RAM_FILES[index];
    const kandaNumber = index + 1;
    const raw = await readCache<Record<string, unknown>[]>(
      `https://raw.githubusercontent.com/WirelessAlien/Ramcharitmanas/main/main/data/verses/${file}.json`,
      `ram-${file}.json`,
    );
    const verses: Verse[] = raw.map((entry, verseIndex) => {
      const original = normaliseWhitespace(String(entry.content ?? ""));
      const sourceNumber = String(entry["verse-number"] ?? verseIndex + 1);
      return {
        id: `ramcharitmanas:${kandaNumber}.${verseIndex + 1}`,
        path: [String(kandaNumber), String(verseIndex + 1)],
        type: "group" as VerseType,
        chapter: kandaNumber,
        verse: verseIndex + 1,
        sanskrit: original,
        original,
        translations: {},
        label: `Doha group ${sourceNumber}`,
      };
    });

    chapters.push({ ...RAM_META[index], verseCount: verses.length });
    versesByChapter.set(kandaNumber, verses);
    await writeJson(path.join(DATA, "ramcharitmanas", "verses", `${kandaNumber}.json`), verses);
  }

  await writeJson(path.join(DATA, "ramcharitmanas", "chapters.json"), chapters, true);
  return { chapters, versesByChapter };
}

async function main() {
  await fs.rm(path.join(DATA, "bhagavad-gita"), { recursive: true, force: true });
  await fs.rm(path.join(DATA, "ashtavakra-gita"), { recursive: true, force: true });
  await fs.rm(path.join(DATA, "hanuman-chalisa"), { recursive: true, force: true });
  await fs.rm(path.join(DATA, "ramcharitmanas"), { recursive: true, force: true });

  const gita = await buildGita();
  const ashtavakra = await buildAshtavakra();
  const hanuman = await buildHanuman();
  const ram = await buildRamcharitmanas();

  const all: Record<
    string,
    { chapters: Chapter[]; versesByChapter?: Map<number, Verse[]>; verses?: Verse[] }
  > = {
    "bhagavad-gita": gita,
    "ashtavakra-gita": ashtavakra,
    "hanuman-chalisa": hanuman,
    ramcharitmanas: ram,
  };

  const library: ScriptureLibraryEntry[] = scriptures.map((meta) => {
    const result = all[meta.slug];
    const totalVerses = meta.singlePage
      ? (result.verses?.length ?? 0)
      : result.chapters.reduce((sum, chapter) => sum + chapter.verseCount, 0);
    return {
      ...meta,
      chapters: result.chapters,
      sectionCount: result.chapters.length,
      totalVerses,
    };
  });

  const searchIndex: SearchEntry[] = [];
  for (const meta of library) {
    if (meta.singlePage) {
      const verses = all[meta.slug].verses ?? [];
      for (const verse of verses) {
        searchIndex.push({
          id: verse.id,
          scripture: meta.slug,
          scriptureTitle: meta.title,
          path: verse.path,
          reference: `Hanuman Chalisa · ${verse.label}`,
          label: verse.label ?? "Verse",
          sanskrit: verse.original,
          transliteration: verse.transliteration ?? "",
          en: verse.translations.en ?? "",
          hi: verse.translations.hi ?? "",
          type: verse.type,
        });
      }
      continue;
    }

    for (const chapter of meta.chapters) {
      const verses = all[meta.slug].versesByChapter?.get(Number(chapter.number)) ?? [];
      for (const verse of verses) {
        searchIndex.push({
          id: verse.id,
          scripture: meta.slug,
          scriptureTitle: meta.title,
          path: verse.path,
          reference: searchReference(meta.title, chapter, verse),
          label: verse.label ?? `Verse ${chapter.number}.${verse.verse}`,
          sanskrit: verse.original,
          transliteration: verse.transliteration ?? "",
          en: verse.translations.en ?? "",
          hi: verse.translations.hi ?? "",
          type: verse.type,
        });
      }
    }
  }

  await fs.mkdir(PUBLIC, { recursive: true });
  await writeJson(path.join(DATA, "library.json"), library, true);
  await writeJson(path.join(DATA, "search-index.json"), searchIndex);
  await writeJson(path.join(PUBLIC, "search-index.json"), searchIndex);

  console.log(
    [
      "Data build complete.",
      ...library.map(
        (meta) =>
          `  ${meta.title}: ${meta.totalVerses} verses across ${meta.sectionCount} ${meta.structure.sectionPlural.toLowerCase()}`,
      ),
      `  Search index: ${searchIndex.length} entries`,
    ].join("\n"),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
