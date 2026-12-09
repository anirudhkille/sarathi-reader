/** @vitest-environment jsdom */
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_SETTINGS,
  STORAGE_EVENT,
  countRead,
  readBookmarks,
  readLastRead,
  readProgress,
  readSettings,
  removeBookmark,
  saveLastRead,
  setLanguage,
  setVerseRead,
  subscribeToStorage,
  toggleBookmark,
  updateBookmarkNote,
  writeSettings,
} from "@/lib/storage";
import type { Bookmark } from "@/lib/types";

const bookmark: Bookmark = {
  id: "bhagavad-gita:2.47",
  scripture: "bhagavad-gita",
  path: ["2", "47"],
  title: "Verse 2.47",
  reference: "Verse 2.47",
  sanskrit: "कर्मण्येवाधिकारस्ते",
  translation: "You have a right to action.",
  createdAt: 1,
};

beforeEach(() => {
  window.localStorage.clear();
});

describe("local storage", () => {
  it("returns defaults when storage is empty", () => {
    expect(readSettings()).toEqual(DEFAULT_SETTINGS);
    expect(readBookmarks()).toEqual([]);
    expect(readProgress()).toEqual({ read: {}, lastRead: null });
  });

  it("recovers from malformed JSON or invalid shapes", () => {
    window.localStorage.setItem("sarathi:settings:v1", "{not-json");
    window.localStorage.setItem("sarathi:bookmarks:v1", "null");
    window.localStorage.setItem("sarathi:progress:v1", "null");
    expect(readSettings()).toEqual(DEFAULT_SETTINGS);
    expect(readBookmarks()).toEqual([]);
    expect(readProgress()).toEqual({ read: {}, lastRead: null });
  });

  it("persists settings and language", () => {
    writeSettings({ ...DEFAULT_SETTINGS, fontSize: 22 });
    setLanguage("hi");
    expect(readSettings()).toEqual({ ...DEFAULT_SETTINGS, fontSize: 22, language: "hi" });
  });

  it("toggles, annotates and removes bookmarks", () => {
    expect(toggleBookmark(bookmark)).toBe(true);
    expect(readBookmarks()).toEqual([bookmark]);
    updateBookmarkNote(bookmark.id, "A private note");
    expect(readBookmarks()[0]?.note).toBe("A private note");
    removeBookmark(bookmark.id);
    expect(readBookmarks()).toEqual([]);
  });

  it("toggles a bookmark off when it already exists", () => {
    toggleBookmark(bookmark);
    expect(toggleBookmark(bookmark)).toBe(false);
    expect(readBookmarks()).toEqual([]);
  });

  it("tracks read verses and the last read position", () => {
    setVerseRead(bookmark.id, true);
    expect(countRead("bhagavad-gita", [bookmark.id])).toBe(1);
    saveLastRead({
      scripture: "bhagavad-gita",
      path: bookmark.path,
      title: "Bhagavad Gita",
      reference: bookmark.reference,
      updatedAt: 5,
    });
    expect(readLastRead()?.reference).toBe("Verse 2.47");
    setVerseRead(bookmark.id, false);
    expect(countRead("bhagavad-gita", [bookmark.id])).toBe(0);
  });

  it("notifies subscribers on custom storage writes", () => {
    const listener = vi.fn();
    const unsubscribe = subscribeToStorage(listener);
    writeSettings(DEFAULT_SETTINGS);
    window.dispatchEvent(new Event(STORAGE_EVENT));
    expect(listener).toHaveBeenCalledTimes(2);
    unsubscribe();
    writeSettings(DEFAULT_SETTINGS);
    expect(listener).toHaveBeenCalledTimes(2);
  });
});
