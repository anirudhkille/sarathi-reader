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
    tradition: "Vedic · Itihasa",
    language: "sa",
    description:
      "A timeless dialogue between Krishna and Arjuna on duty, devotion and the nature of the self.",
    longDescription:
      "Spoken on the field of Kurukshetra, the Bhagavad Gita is a conversation between the warrior Arjuna and his charioteer Krishna. Across eighteen chapters it moves from despair to clarity, weaving together action, knowledge and devotion into a practical philosophy for living.",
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
    description:
      "A radical, luminous dialogue on non-duality between the sage Ashtavakra and King Janaka.",
    longDescription:
      "The Ashtavakra Gita is a compact masterpiece of Advaita Vedanta. In twenty short chapters, the sage Ashtavakra points King Janaka again and again toward the effortless freedom that is already present. It is less a set of instructions than a mirror for the self.",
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
    tradition: "Bhakti · Awadhi",
    language: "awa",
    description: "Forty verses of devotion to Hanuman — strength, courage and unwavering service.",
    longDescription:
      "The Hanuman Chalisa is a forty-verse hymn by the poet-saint Tulsidas. Written in Awadhi, it is recited by millions each Tuesday and Saturday, asking Hanuman for strength, wisdom and protection. Read it as a single, uninterrupted scroll or enter recitation mode.",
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
    tradition: "Bhakti · Awadhi",
    language: "awa",
    description: "Tulsidas’s retelling of the Ramayana in seven kandas of luminous Awadhi verse.",
    longDescription:
      "The Ramcharitmanas is Tulsidas’s devotional retelling of the life of Rama, composed in Awadhi. Its seven kandas carry the reader from Rama’s childhood to his return to Ayodhya. This reader presents the complete text, grouped by kanda and by its traditional doha-and-chaupai units.",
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
