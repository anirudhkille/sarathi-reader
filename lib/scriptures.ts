import type { ScriptureMeta } from "@/lib/types";

/**
 * Every scripture in the reader is described here.
 *
 * To add another text: add its generated folder under `data/<slug>/`, append an
 * entry to this array, and re-run `bun run build-data`. No route or component
 * changes are required.
 */
export const scriptures: ScriptureMeta[] = [
  {
    slug: "bhagavad-gita",
    title: "Bhagavad Gita",
    nativeTitle: "भगवद्गीता",
    author: "Vyasa",
    tradition: "Itihasa",
    language: "sa",
    description:
      "Krishna and Arjuna's dialogue on duty, devotion and the self, in eighteen chapters.",
    longDescription:
      "On the battlefield at Kurukshetra, Arjuna asks Krishna how to act. Across eighteen chapters, their conversation addresses duty, knowledge and devotion.",
    accent: "oklch(0.65 0.17 50)",
    accentDark: "oklch(0.74 0.15 60)",
    order: 1,
    structure: {
      section: "Chapter",
      sectionPlural: "Chapters",
      sectionNative: "अध्याय",
      verse: "Verse",
      versePlural: "Verses",
      verseNative: "श्लोक",
    },
    source: {
      label: "gita/gita dataset",
      url: "https://github.com/gita/gita",
      license: "The Unlicense (public domain)",
    },
  },
  {
    slug: "ashtavakra-gita",
    title: "Ashtavakra Gita",
    nativeTitle: "अष्टावक्रगीता",
    author: "Ashtavakra",
    tradition: "Advaita Vedanta",
    language: "sa",
    description: "A dialogue between the sage Ashtavakra and King Janaka on non-dual awareness.",
    longDescription:
      "A short Advaita Vedanta text in twenty chapters. Ashtavakra responds to King Janaka's questions about the self, freedom and the nature of experience.",
    accent: "oklch(0.50 0.12 275)",
    accentDark: "oklch(0.75 0.10 275)",
    order: 2,
    structure: {
      section: "Chapter",
      sectionPlural: "Chapters",
      sectionNative: "प्रकरण",
      verse: "Verse",
      versePlural: "Verses",
      verseNative: "श्लोक",
    },
    source: {
      label: "dhrmaorg/ashtavakra_gita dataset",
      url: "https://github.com/dhrmaorg/ashtavakra_gita",
      license: "Open dataset · sources credited in README",
    },
  },
  {
    slug: "hanuman-chalisa",
    title: "Hanuman Chalisa",
    nativeTitle: "हनुमान चालीसा",
    author: "Tulsidas",
    tradition: "Bhakti, Awadhi",
    language: "awa",
    description: "The Hanuman Chalisa in Awadhi, with transliteration and English meaning.",
    longDescription:
      "A forty-verse hymn by the poet-saint Tulsidas, traditionally recited on Tuesdays and Saturdays. This edition presents the Awadhi text with transliteration and English translation.",
    accent: "oklch(0.60 0.20 35)",
    accentDark: "oklch(0.76 0.15 35)",
    order: 3,
    singlePage: true,
    structure: {
      section: "Collection",
      sectionPlural: "Collections",
      sectionNative: "संग्रह",
      verse: "Verse",
      versePlural: "Verses",
      verseNative: "चौपाई",
    },
    source: {
      label: "anonatul/hanuman-chalisa-api dataset",
      url: "https://github.com/anonatul/hanuman-chalisa-api",
      license: "Open dataset · attribution in README",
    },
  },
  {
    slug: "ramcharitmanas",
    title: "Ramcharitmanas",
    nativeTitle: "रामचरितमानस",
    author: "Tulsidas",
    tradition: "Bhakti, Awadhi",
    language: "awa",
    description: "Tulsidas's retelling of the Ramayana in seven kandas, in Awadhi.",
    longDescription:
      "Tulsidas's retelling of the life of Rama, composed in Awadhi. Its seven kandas run from Rama's childhood to his return to Ayodhya. This reader presents the complete text, grouped by kanda and by its doha-and-chaupai units.",
    accent: "oklch(0.50 0.09 200)",
    accentDark: "oklch(0.75 0.08 200)",
    order: 4,
    structure: {
      section: "Kanda",
      sectionPlural: "Kandas",
      sectionNative: "काण्ड",
      verse: "Doha group",
      versePlural: "Doha groups",
      verseNative: "दोहा समूह",
    },
    source: {
      label: "WirelessAlien/Ramcharitmanas dataset",
      url: "https://github.com/WirelessAlien/Ramcharitmanas",
      license: "The Unlicense (public domain)",
    },
  },
];

export const scriptureBySlug = new Map(scriptures.map((scripture) => [scripture.slug, scripture]));

export function getScripture(slug: string) {
  return scriptureBySlug.get(slug);
}

export function scripturePath(slug: string) {
  return `/${slug}`;
}
