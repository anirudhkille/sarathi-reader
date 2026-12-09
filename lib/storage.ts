"use client";

import type {
  Bookmark,
  LanguageCode,
  LastRead,
  ReaderSettings,
  ReadingProgress,
} from "@/lib/types";

export const STORAGE_EVENT = "sarathi:storage";

const KEYS = {
  bookmarks: "sarathi:bookmarks:v1",
  progress: "sarathi:progress:v1",
  settings: "sarathi:settings:v1",
} as const;

export const DEFAULT_SETTINGS: ReaderSettings = {
  fontSize: 18,
  showSanskrit: true,
  showTransliteration: true,
  showWordMeanings: true,
  language: "en",
};

function isBrowser() {
  return typeof window !== "undefined";
}

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key } }));
  } catch {
    // Private mode, quota errors and disabled storage should never break reading.
  }
}

export function readBookmarks(): Bookmark[] {
  const value = read<unknown>(KEYS.bookmarks, []);
  return Array.isArray(value) ? (value as Bookmark[]) : [];
}

export function writeBookmarks(bookmarks: Bookmark[]) {
  write(KEYS.bookmarks, bookmarks);
}

export function toggleBookmark(bookmark: Bookmark) {
  const bookmarks = readBookmarks();
  const exists = bookmarks.some((item) => item.id === bookmark.id);
  writeBookmarks(
    exists ? bookmarks.filter((item) => item.id !== bookmark.id) : [bookmark, ...bookmarks],
  );
  return !exists;
}

export function removeBookmark(id: string) {
  writeBookmarks(readBookmarks().filter((item) => item.id !== id));
}

export function updateBookmarkNote(id: string, note: string) {
  writeBookmarks(readBookmarks().map((item) => (item.id === id ? { ...item, note } : item)));
}

export function readProgress(): ReadingProgress {
  const value = read<Partial<ReadingProgress> | null>(KEYS.progress, null);
  const readState =
    value && typeof value.read === "object" && value.read !== null ? value.read : {};
  return {
    read: readState,
    lastRead: value?.lastRead ?? null,
  };
}

export function writeProgress(progress: ReadingProgress) {
  write(KEYS.progress, progress);
}

export function setVerseRead(id: string, read: boolean) {
  const progress = readProgress();
  const next = { ...progress.read };
  if (read) next[id] = true;
  else delete next[id];
  writeProgress({ ...progress, read: next });
}

export function saveLastRead(lastRead: LastRead) {
  const progress = readProgress();
  writeProgress({ ...progress, lastRead });
}

export function readLastRead(): LastRead | null {
  return readProgress().lastRead;
}

export function countRead(slug: string, ids: string[]) {
  const progress = readProgress();
  return ids.reduce((total, id) => total + (progress.read[id] ? 1 : 0), 0);
}

export function readSettings(): ReaderSettings {
  const value = read<Partial<ReaderSettings> | null>(KEYS.settings, null);
  return {
    ...DEFAULT_SETTINGS,
    ...(value && typeof value === "object" ? value : {}),
  };
}

export function writeSettings(settings: ReaderSettings) {
  write(KEYS.settings, settings);
}

export function setLanguage(language: LanguageCode) {
  const settings = readSettings();
  writeSettings({ ...settings, language });
}

export function subscribeToStorage(callback: () => void) {
  if (!isBrowser()) return () => {};
  const onStorage = (event: StorageEvent) => {
    if (!event.key || (Object.values(KEYS) as string[]).includes(event.key)) {
      callback();
    }
  };
  const onCustom = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT, onCustom);
  };
}
