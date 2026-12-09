import fs from "node:fs/promises";
import path from "node:path";
import { CACHE } from "./config";
import type { Chapter, Verse } from "../../lib/types";

export type Json = Record<string, unknown> | unknown[];

export async function readCache<T = Json>(url: string, key: string): Promise<T> {
  await fs.mkdir(CACHE, { recursive: true });
  const file = path.join(CACHE, key);
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as T;
  } catch {
    // Cache miss or an old partial file. Download it once.
  }

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not download ${url}: ${response.status}`);
  const text = await response.text();
  await fs.writeFile(file, text);
  return JSON.parse(text) as T;
}

export async function writeJson(file: string, value: unknown, pretty = false) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, pretty ? 2 : 0) + "\n");
}

export function normaliseWhitespace(text: string) {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function cleanGitaSanskrit(text: string, chapter: number, verse: number) {
  const marker = new RegExp(`\\.?\\s*।।\\s*${chapter}\\.${verse}\\s*।।\\s*$`);
  return normaliseWhitespace(text.replace(marker, "").replace(/।।\s*$/g, ""));
}

export function normaliseTranslation(text?: string) {
  if (!text) return "";
  const cleaned = normaliseWhitespace(text.replace(/^।।\s*[\d.]+\s*।।\s*/, ""));
  if (/^no translation$/i.test(cleaned) || /^\s*$/.test(cleaned)) return "";
  return cleaned;
}

export function searchReference(
  scriptureTitle: string,
  chapter: Chapter | undefined,
  verse: Verse,
  singlePage = false,
) {
  if (singlePage) return `${scriptureTitle} · ${verse.label ?? "Verse"}`;
  if (!chapter) return scriptureTitle;
  if (chapter.number && verse.verse !== undefined) {
    return `Verse ${chapter.number}.${verse.verse}`;
  }
  return `${scriptureTitle} · ${verse.label ?? verse.id}`;
}
