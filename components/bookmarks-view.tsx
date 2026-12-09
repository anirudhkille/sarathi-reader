"use client";

import * as React from "react";
import { toast } from "sonner";
import { BookmarkNoteDialog } from "@/components/bookmarks-view/bookmark-note-dialog";
import { BookmarkToolbar } from "@/components/bookmarks-view/bookmark-toolbar";
import { BookmarksEmpty } from "@/components/bookmarks-view/bookmarks-empty";
import { BookmarksHeader } from "@/components/bookmarks-view/bookmarks-header";
import { BookmarksList } from "@/components/bookmarks-view/bookmarks-list";
import { filterBookmarks } from "@/lib/bookmarks";
import { useBookmarks } from "@/lib/hooks";
import { removeBookmark, updateBookmarkNote } from "@/lib/storage";
import type { Bookmark } from "@/lib/types";

export function BookmarksView({ scriptures }: { scriptures: { slug: string; title: string }[] }) {
  const { bookmarks, mounted } = useBookmarks();
  const [filter, setFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [editing, setEditing] = React.useState<Bookmark | null>(null);
  const [note, setNote] = React.useState("");
  const filtered = React.useMemo(
    () => filterBookmarks(bookmarks, filter, query),
    [bookmarks, filter, query],
  );

  function openNote(bookmark: Bookmark) {
    setEditing(bookmark);
    setNote(bookmark.note ?? "");
  }

  function saveNote() {
    if (!editing) return;
    updateBookmarkNote(editing.id, note.trim());
    toast.success(note.trim() ? "Note saved" : "Note removed");
    setEditing(null);
  }

  function remove(bookmark: Bookmark) {
    removeBookmark(bookmark.id);
    toast.success("Bookmark removed", { description: bookmark.reference });
  }

  if (!mounted) return <BookmarksLoading />;

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
      <BookmarksHeader count={bookmarks.length} />
      {bookmarks.length > 0 ? (
        <div className="mt-8 space-y-4">
          <BookmarkToolbar
            query={query}
            onQueryChange={setQuery}
            filter={filter}
            onFilterChange={setFilter}
            scriptures={scriptures}
          />
          <BookmarksList
            bookmarks={filtered}
            scriptures={scriptures}
            onNote={openNote}
            onRemove={remove}
          />
        </div>
      ) : (
        <BookmarksEmpty />
      )}
      <BookmarkNoteDialog
        bookmark={editing}
        note={note}
        onNoteChange={setNote}
        onSave={saveNote}
        onClose={() => setEditing(null)}
      />
    </div>
  );
}

function BookmarksLoading() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <div className="bg-muted h-8 w-48 animate-pulse rounded-md" />
      <div className="mt-8 space-y-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-muted/60 h-32 animate-pulse rounded-xl" />
        ))}
      </div>
    </div>
  );
}
