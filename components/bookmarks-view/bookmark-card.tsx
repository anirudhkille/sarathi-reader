import Link from "next/link";
import { ArrowUpRight, FileText, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getScripture } from "@/lib/scriptures";
import { verseHref } from "@/lib/routes";
import type { Bookmark } from "@/lib/types";

export function BookmarkCard({
  bookmark,
  scriptureTitle,
  onNote,
  onRemove,
}: {
  bookmark: Bookmark;
  scriptureTitle: string;
  onNote: () => void;
  onRemove: () => void;
}) {
  const language = getScripture(bookmark.scripture)?.language ?? "sa";

  return (
    <article
      data-scripture={bookmark.scripture}
      className="bg-card rounded-xl border p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="verse-label text-[var(--scripture-accent)]">{bookmark.reference}</p>
          <p className="text-muted-foreground mt-1 text-xs">{scriptureTitle}</p>
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onNote}
            aria-label={`${bookmark.note ? "Edit" : "Add"} note`}
            title={bookmark.note ? "Edit note" : "Add note"}
          >
            <FileText className={bookmark.note ? "text-primary size-4" : "size-4"} />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onRemove}
            aria-label="Remove bookmark"
            title="Remove bookmark"
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>

      <Link
        href={verseHref(
          bookmark.scripture,
          bookmark.path,
          bookmark.scripture === "hanuman-chalisa",
        )}
        className="group mt-3 block"
      >
        <p
          lang={language}
          className="font-sanskrit text-sanskrit line-clamp-3 text-lg leading-[1.9] whitespace-pre-line"
        >
          {bookmark.sanskrit}
        </p>
        {bookmark.translation ? (
          <p className="text-foreground/80 mt-2 line-clamp-2 font-serif text-sm leading-relaxed">
            {bookmark.translation}
          </p>
        ) : null}
        <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-[var(--scripture-accent)]">
          Open verse
          <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Link>

      {bookmark.note ? (
        <button
          type="button"
          onClick={onNote}
          className="border-accent bg-secondary/40 hover:bg-secondary/60 text-foreground/75 mt-4 block w-full rounded-lg border-l-2 px-3.5 py-2.5 text-left text-xs leading-relaxed"
        >
          <span className="text-muted-foreground mb-1 block text-[9px] font-semibold tracking-[0.12em] uppercase">
            Your note
          </span>
          {bookmark.note}
        </button>
      ) : null}
    </article>
  );
}
