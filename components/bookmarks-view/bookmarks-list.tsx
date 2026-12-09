import { BookmarkCard } from "@/components/bookmarks-view/bookmark-card";
import type { Bookmark } from "@/lib/types";

export function BookmarksList({
  bookmarks,
  scriptures,
  onNote,
  onRemove,
}: {
  bookmarks: Bookmark[];
  scriptures: { slug: string; title: string }[];
  onNote: (bookmark: Bookmark) => void;
  onRemove: (bookmark: Bookmark) => void;
}) {
  if (bookmarks.length === 0) {
    return (
      <div className="text-muted-foreground rounded-xl border border-dashed px-6 py-12 text-center text-sm">
        No bookmarks match this filter.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {bookmarks.map((bookmark) => {
        const scripture = scriptures.find((entry) => entry.slug === bookmark.scripture);
        return (
          <BookmarkCard
            key={bookmark.id}
            bookmark={bookmark}
            scriptureTitle={scripture?.title ?? bookmark.scripture}
            onNote={() => onNote(bookmark)}
            onRemove={() => onRemove(bookmark)}
          />
        );
      })}
    </div>
  );
}
