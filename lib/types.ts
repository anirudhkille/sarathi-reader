export type LanguageCode = "en" | "hi";

export type VerseType = "shloka" | "doha" | "chaupai" | "sortha" | "chhand" | "group";

export interface VerseTranslations {
  en?: string;
  hi?: string;
}

/**
 * The canonical verse shape for every scripture.
 *
 * `sanskrit` is kept as a friendly alias of `original` because the Bhagavad
 * Gita dataset and the original brief both use that name.
 */
export interface Verse {
  id: string;
  path: string[];
  type: VerseType;
  chapter?: number | string;
  verse?: number | string;
  sanskrit: string;
  original: string;
  transliteration?: string;
  wordMeanings?: string;
  translations: VerseTranslations;
  label?: string;
  speaker?: string;
}

export interface Chapter {
  number: number | string;
  slug: string;
  name: string;
  transliterated: string;
  englishName: string;
  meaning?: string;
  summary?: string;
  summaryHi?: string;
  verseCount: number;
}

export interface ScriptureStructure {
  section: string;
  sectionPlural: string;
  sectionNative: string;
  verse: string;
  versePlural: string;
  verseNative: string;
}

export interface ScriptureMeta {
  slug: string;
  title: string;
  nativeTitle: string;
  author: string;
  tradition: string;
  language: "sa" | "awa";
  description: string;
  longDescription: string;
  accent: string;
  accentDark: string;
  order: number;
  singlePage?: boolean;
  structure: ScriptureStructure;
  source: {
    label: string;
    url: string;
    license: string;
  };
}

export interface ScriptureLibraryEntry extends ScriptureMeta {
  totalVerses: number;
  sectionCount: number;
  chapters: Chapter[];
}

export interface SearchEntry {
  id: string;
  scripture: string;
  scriptureTitle: string;
  path: string[];
  reference: string;
  label: string;
  sanskrit: string;
  transliteration: string;
  en: string;
  hi: string;
  type: VerseType;
}

export interface Bookmark {
  id: string;
  scripture: string;
  path: string[];
  title: string;
  reference: string;
  sanskrit: string;
  translation: string;
  note?: string;
  createdAt: number;
}

export interface LastRead {
  scripture: string;
  path: string[];
  title: string;
  reference: string;
  updatedAt: number;
}

export interface VerseNavigation {
  href: string;
  label: string;
  sublabel: string;
}

export interface ReadingProgress {
  read: Record<string, boolean>;
  lastRead: LastRead | null;
}

export interface ReaderSettings {
  fontSize: number;
  showSanskrit: boolean;
  showTransliteration: boolean;
  showWordMeanings: boolean;
  language: LanguageCode;
}
