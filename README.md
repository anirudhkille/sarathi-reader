# Sarathi

A reader for the Bhagavad Gita, Ashtavakra Gita, Hanuman Chalisa and Ramcharitmanas. Built with Next.js App Router, React Server Components, Tailwind CSS v4, shadcn/ui on Base UI, and Bun.

The first release includes:

- **Bhagavad Gita** — 18 chapters, 701 verses, Sanskrit, transliteration, word meanings, English and Hindi translations
- **Ashtavakra Gita** — 20 chapters, 298 verses
- **Hanuman Chalisa** — 43 verses in a continuous recitation reader
- **Ramcharitmanas** — 7 kandas, 1,074 doha groups in the original Awadhi

Every text shares one generic reader, one search index, one bookmark store and one set of reading preferences.

## Requirements

- [Bun](https://bun.sh) 1.4+
- Node.js 20+ (Next.js runtime)

## Setup

```bash
bun install
bun run build-data
bun dev
```

Open <http://localhost:3000>.

`bun run build-data` downloads the upstream datasets once into `.cache/sources`, then writes normalized JSON into `data/` and `public/search-index.json`. The generated data is committed, so the app can be built without network access after the first data build.

### Production

```bash
bun run build
bun start
```

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin for canonical URLs, Open Graph metadata, `robots.txt` and `sitemap.xml`. Production falls back to `VERCEL_PROJECT_PRODUCTION_URL` and then `https://sarathi-reader.vercel.app`; development uses `http://localhost:3000` when none is set.

## Commands

| Command                  | Purpose                                                    |
| ------------------------ | ---------------------------------------------------------- |
| `bun dev`                | Start the development server                               |
| `bun run build-data`     | Rebuild all normalized scripture data and the search index |
| `bun run generate-icons` | Regenerate favicon and PWA icons from the SVG sources      |
| `bun run build`          | Production build                                           |
| `bun run typecheck`      | TypeScript checks                                          |
| `bun run lint`           | oxlint, including maximum file and function length         |
| `bun run format`         | Prettier with Tailwind class sorting                       |
| `bun run check`          | Typecheck, lint and formatting check                       |
| `bun run test`           | Vitest unit, storage and data-integrity tests              |
| `bun run test:e2e`       | Playwright desktop and mobile UI tests, including axe      |
| `bun run test:all`       | Unit tests followed by the full browser suite              |

The browser suite starts its own dev server on port 3300 and uses the installed Chrome.
It covers reading navigation, search, bookmarks and notes, settings persistence,
progress, keyboard and swipe navigation, legacy redirects, all four scriptures, and
accessibility scans on the main routes.

## Architecture

```
app/
  page.tsx                         Library home + verse of the day
  [scripture]/page.tsx             Scripture landing page
  [scripture]/[...path]/page.tsx   Generic section/verse reader
  bookmarks/page.tsx               Saved verses
  search/page.tsx                  Full search
  og/route.tsx                     Generated social image for verses and sections
  opengraph-image.tsx              Default site social image
  twitter-image.tsx                Twitter card image
  manifest.ts, robots.ts, sitemap.ts
components/                        Reader UI and shadcn/ui primitives
lib/
  scriptures.ts                    The only config needed to add a text
  translations.ts                  Swappable translator credits
  data.ts                          Server-side JSON loaders
  storage.ts                       Safe localStorage helpers
data/                              Generated normalized JSON
scripts/build-data.ts              Data pipeline entry point
scripts/builders/                  One builder per scripture + search index
scripts/data/                      Source URLs, IO, normalization helpers
scripts/generate-icons.ts          Favicon and PWA icon generation
assets/                            Icon sources and OG image font
```

### Adding a scripture

1. Generate `data/<slug>/chapters.json` and `data/<slug>/verses/<section>.json` using the canonical `Verse` and `Chapter` types.
2. Add a `ScriptureMeta` entry to `lib/scriptures.ts`.
3. Add translator credits to `lib/translations.ts`.
4. Add the source to `scripts/build-data.ts` if the data should be reproducible.
5. Run `bun run build-data`.

No new page code is required. Routes, static params, search, bookmarks, progress and settings are all driven by the config and the generated `data/library.json`.

The normalized verse shape is:

```ts
{
  id: string;
  path: string[];
  type: "shloka" | "doha" | "chaupai" | "sortha" | "chhand" | "group";
  original: string;
  sanskrit: string;              // alias of original
  transliteration?: string;
  wordMeanings?: string;
  translations: { en?: string; hi?: string };
  label?: string;
}
```

## Data and translation credits

Sanskrit and Awadhi source texts are public domain. Translation availability and licensing differ by dataset, so each source is listed here and translator names are shown beneath every translated verse.

### Bhagavad Gita

- Source: [gita/gita](https://github.com/gita/gita)
- License: [The Unlicense](https://github.com/gita/gita/blob/main/LICENSE) (public domain)
- English: **Shri Purohit Swami** (1935), published in the gita/gita dataset
- Hindi: **Swami Ramsukhdas**, published in the gita/gita dataset
- Transliteration and word meanings: gita/gita dataset

### Ashtavakra Gita

- Source: [dhrmaorg/ashtavakra_gita](https://github.com/dhrmaorg/ashtavakra_gita)
- Sanskrit, transliteration and chapter metadata: the upstream dataset
- English: **John Henry Richards**
- Hindi: **Vedic Scriptures**
- The upstream repository does not declare a single blanket license. Verify the rights for your jurisdiction and intended use before republishing commercially.

### Hanuman Chalisa

- Source: [anonatul/hanuman-chalisa-api](https://github.com/anonatul/hanuman-chalisa-api)
- Original Awadhi text and transliteration: the upstream dataset
- English meaning: the upstream dataset
- Hindi prose meaning is not present in the dataset. When Hindi is selected, the reader clearly falls back to English rather than inventing a translation.
- The upstream repository does not declare a blanket license. Verify before commercial republication.

### Ramcharitmanas

- Source: [WirelessAlien/Ramcharitmanas](https://github.com/WirelessAlien/Ramcharitmanas)
- License: [The Unlicense](https://github.com/WirelessAlien/Ramcharitmanas/blob/main/LICENSE) (public domain)
- Original Awadhi text only. The dataset has no complete English or Hindi prose translation.
- Each JSON entry is presented as one doha group. Kanda names, transliterations and short descriptions were written for this reader.

If you replace a translation, update `lib/translations.ts` and the author preference in `scripts/build-data.ts`, then rebuild the data.

## Design and accessibility

- Warm paper light theme, deep indigo night theme and a dedicated sepia reading theme
- Noto Serif Devanagari for Sanskrit and Awadhi, Literata for reading text, Inter for UI
- Mobile-first 680px reading measure, max 1200px layout
- Semantic headings, `lang="sa"` and `lang="awa"` on original text, visible focus rings, skip link and AA contrast
- Keyboard verse navigation with `←` and `→`; swipe navigation on touch screens
- Reduced-motion support for page transitions and auto-scroll
- Personalized reading settings, progress, bookmarks and notes are stored only in `localStorage`
- PWA manifest and a small offline service worker; visited pages remain available offline

## Author

Built by [Anirudh Kille](https://www.anirudhkille.com/).

- [Website](https://www.anirudhkille.com/)
- [LinkedIn](https://www.linkedin.com/in/anirudh-kille)
- [GitHub](https://github.com/anirudhkille)

## License

Application code is released under the MIT License. Scripture texts and translations retain the licenses and credits of their upstream sources listed above.
