import type { Bookmark } from "@/lib/types";

export function filterBookmarks(bookmarks: Bookmark[], filter: string, query: string) {
  const needle = query.trim().toLowerCase();
  return bookmarks.filter((bookmark) => {
    const matchesScripture = filter === "all" || bookmark.scripture === filter;
    if (!matchesScripture) return false;
    if (!needle) return true;
    return [
      bookmark.title,
      bookmark.reference,
      bookmark.sanskrit,
      bookmark.translation,
      bookmark.note,
    ]
      .filter(Boolean)
      .some((value) => value!.toLowerCase().includes(needle));
  });
}
