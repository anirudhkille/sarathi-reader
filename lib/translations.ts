import type { LanguageCode } from "@/lib/types";

export interface TranslatorCredit {
  name: string;
  language: LanguageCode;
  source: string;
}

/**
 * Swap translations here. The build script reads these preferences by author
 * name, so no other file needs to change when a different translation is used.
 *
 * The English and Hindi texts bundled with the gita/gita dataset are released
 * under its Unlicense dedication. Translator names are always shown in the UI.
 */
export const translationConfig: Record<
  string,
  {
    en?: TranslatorCredit;
    hi?: TranslatorCredit;
    fallbackLanguage: LanguageCode;
  }
> = {
  "bhagavad-gita": {
    en: {
      name: "Shri Purohit Swami",
      language: "en",
      source: "gita/gita · The Unlicense",
    },
    hi: {
      name: "Swami Ramsukhdas",
      language: "hi",
      source: "gita/gita · The Unlicense",
    },
    fallbackLanguage: "en",
  },
  "ashtavakra-gita": {
    en: {
      name: "John Henry Richards",
      language: "en",
      source: "dhrmaorg/ashtavakra_gita",
    },
    hi: {
      name: "Vedic Scriptures",
      language: "hi",
      source: "dhrmaorg/ashtavakra_gita",
    },
    fallbackLanguage: "en",
  },
  "hanuman-chalisa": {
    en: {
      name: "Hanuman Chalisa API",
      language: "en",
      source: "anonatul/hanuman-chalisa-api",
    },
    fallbackLanguage: "en",
  },
  ramcharitmanas: {
    fallbackLanguage: "en",
  },
};

export function getTranslator(slug: string, language: LanguageCode) {
  return translationConfig[slug]?.[language];
}
