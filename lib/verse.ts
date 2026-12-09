import type { LanguageCode, Verse, VerseTranslations } from "@/lib/types";

const SPEAKER_PATTERN = /(?:उवाच|भगवानुवाच)$/;

export interface VerseTranslation {
  text: string;
  language: LanguageCode | null;
  fallback: boolean;
}

export interface WordMeaning {
  word?: string;
  meaning: string;
}

export function verseReference(verse: Verse) {
  if (verse.label) return verse.label;
  if (verse.chapter !== undefined && verse.verse !== undefined) {
    return `Verse ${verse.chapter}.${verse.verse}`;
  }
  return "Verse";
}

export function resolveVerseTranslation(
  translations: VerseTranslations,
  language: LanguageCode,
): VerseTranslation {
  const preferred = translations[language]?.trim();
  if (preferred) return { text: preferred, language, fallback: false };

  const fallbackLanguage: LanguageCode = language === "hi" ? "en" : "hi";
  const fallback = translations[fallbackLanguage]?.trim();
  if (fallback) return { text: fallback, language: fallbackLanguage, fallback: true };

  return { text: "", language: null, fallback: false };
}

export function splitSanskrit(text: string) {
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => ({
      text: line,
      speaker: SPEAKER_PATTERN.test(line),
    }));
}

export function parseWordMeanings(value?: string): WordMeaning[] {
  if (!value) return [];
  return value
    .split(";")
    .map((meaning) => meaning.trim())
    .filter(Boolean)
    .map((meaning) => {
      const [word, ...rest] = meaning.split("—");
      if (rest.length === 0) return { meaning };
      return {
        word: word.trim(),
        meaning: rest.join("—").trim(),
      };
    });
}

export function composeVerseText({
  sanskrit,
  transliteration,
  translation,
  title,
  reference,
}: {
  sanskrit: string;
  transliteration?: string;
  translation: string;
  title: string;
  reference: string;
}) {
  return [sanskrit, transliteration, translation, "", `— ${title}, ${reference}`]
    .filter(Boolean)
    .join("\n\n");
}
