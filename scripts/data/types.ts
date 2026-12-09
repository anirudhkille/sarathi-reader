import type { Chapter, Verse } from "../../lib/types";

export interface BuildResult {
  chapters: Chapter[];
  versesByChapter?: Map<number, Verse[]>;
  verses?: Verse[];
}

export type BuildResults = Record<string, BuildResult>;
