import path from "node:path";
import type { Chapter } from "../../lib/types";

export const ROOT = process.cwd();
export const CACHE = path.join(ROOT, ".cache", "sources");
export const DATA = path.join(ROOT, "data");
export const PUBLIC = path.join(ROOT, "public");

export const SOURCES = {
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

export const RAM_FILES = [
  "balkanda",
  "ayodhyakanda",
  "aranyakanda",
  "kishkindhakanda",
  "sundarkanda",
  "lankakanda",
  "uttarakanda",
] as const;

export const RAM_META: Omit<Chapter, "verseCount">[] = [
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

export const ASHTAVAKRA_NAMES = [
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
