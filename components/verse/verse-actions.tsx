import { Bookmark, BookmarkCheck, CheckCircle2, Copy, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const actionClass =
  "text-muted-foreground hover:text-foreground h-auto flex-col gap-1.5 px-1 py-2.5 text-[10px] font-medium sm:flex-row sm:text-xs";

export function VerseActions({
  isBookmarked,
  isRead,
  onBookmark,
  onCopy,
  onShare,
  onRead,
}: {
  isBookmarked: boolean;
  isRead: boolean;
  onBookmark: () => void;
  onCopy: () => void;
  onShare: () => void;
  onRead: () => void;
}) {
  return (
    <fieldset
      className="bg-card mt-9 grid min-w-0 grid-cols-4 gap-1 rounded-xl border p-1.5 shadow-sm"
      aria-label="Verse actions"
    >
      <legend className="sr-only">Verse actions</legend>
      <Button
        variant="ghost"
        className={actionClass}
        onClick={onBookmark}
        aria-pressed={isBookmarked}
      >
        {isBookmarked ? (
          <BookmarkCheck className="text-accent size-[18px]" strokeWidth={1.75} />
        ) : (
          <Bookmark className="size-[18px]" strokeWidth={1.75} />
        )}
        {isBookmarked ? "Saved" : "Bookmark"}
      </Button>
      <Button variant="ghost" className={actionClass} onClick={onCopy}>
        <Copy className="size-[18px]" strokeWidth={1.75} />
        Copy
      </Button>
      <Button variant="ghost" className={actionClass} onClick={onShare}>
        <Share2 className="size-[18px]" strokeWidth={1.75} />
        Share
      </Button>
      <Button
        variant="ghost"
        className={cn(actionClass, isRead ? "text-primary-ink" : "text-muted-foreground")}
        onClick={onRead}
        aria-pressed={isRead}
      >
        <CheckCircle2 className="size-[18px]" strokeWidth={1.75} />
        {isRead ? "Read" : "Mark read"}
      </Button>
    </fieldset>
  );
}
