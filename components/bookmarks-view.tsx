"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, BookMarked, FileText, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useBookmarks } from "@/lib/hooks";
import { verseHref } from "@/lib/routes";
import { removeBookmark, updateBookmarkNote } from "@/lib/storage";
import type { Bookmark } from "@/lib/types";

export function BookmarksView({ scriptures }: { scriptures: { slug: string; title: string }[] }) {
  const { bookmarks, mounted } = useBookmarks();
  const [filter, setFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [editing, setEditing] = React.useState<Bookmark | null>(null);
  const [note, setNote] = React.useState("");

  const filtered = bookmarks.filter((bookmark) => {
    const matchesScripture = filter === "all" || bookmark.scripture === filter;
    const needle = query.trim().toLowerCase();
    const matchesText =
      !needle ||
      bookmark.title.toLowerCase().includes(needle) ||
      bookmark.reference.toLowerCase().includes(needle) ||
      bookmark.sanskrit.toLowerCase().includes(needle) ||
      bookmark.translation.toLowerCase().includes(needle) ||
      (bookmark.note ?? "").toLowerCase().includes(needle);
    return matchesScripture && matchesText;
  });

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

  if (!mounted) {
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

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="verse-label text-primary">Your collection</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Bookmarks
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">
            {bookmarks.length === 0
              ? "Verses you save will live here, on this device."
              : `${bookmarks.length} saved ${bookmarks.length === 1 ? "verse" : "verses"} across the library.`}
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/search">
            <Search className="size-4" />
            Find a verse
          </Link>
        </Button>
      </div>

      {bookmarks.length > 0 ? (
        <div className="mt-8 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search your bookmarks"
                className="pl-9"
                aria-label="Search bookmarks"
              />
            </div>
            <div className="no-scrollbar overflow-x-auto pb-1">
              <ToggleGroup
                type="single"
                value={filter}
                onValueChange={(value) => value && setFilter(value)}
                size="sm"
                className="w-max"
                aria-label="Filter bookmarks by scripture"
              >
                <ToggleGroupItem value="all">All</ToggleGroupItem>
                {scriptures.map((scripture) => (
                  <ToggleGroupItem key={scripture.slug} value={scripture.slug}>
                    {scripture.title.replace(" Gita", "")}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-muted-foreground rounded-xl border border-dashed px-6 py-12 text-center text-sm">
              No bookmarks match this filter.
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((bookmark) => {
                const scripture = scriptures.find((entry) => entry.slug === bookmark.scripture);
                return (
                  <article
                    key={bookmark.id}
                    data-scripture={bookmark.scripture}
                    className="bg-card rounded-xl border p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="verse-label text-[var(--scripture-accent)]">
                          {bookmark.reference}
                        </p>
                        <p className="text-muted-foreground mt-1 text-xs">
                          {scripture?.title ?? bookmark.scripture}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-0.5">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => openNote(bookmark)}
                          aria-label={`${bookmark.note ? "Edit" : "Add"} note`}
                          title={bookmark.note ? "Edit note" : "Add note"}
                        >
                          <FileText className={bookmark.note ? "text-primary size-4" : "size-4"} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => remove(bookmark)}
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
                        lang={
                          bookmark.scripture === "bhagavad-gita" ||
                          bookmark.scripture === "ashtavakra-gita"
                            ? "sa"
                            : "awa"
                        }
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
                        onClick={() => openNote(bookmark)}
                        className="border-accent bg-secondary/40 text-foreground/75 hover:bg-secondary/60 mt-4 block w-full rounded-lg border-l-2 px-3.5 py-2.5 text-left text-xs leading-relaxed"
                      >
                        <span className="text-muted-foreground mb-1 block text-[9px] font-semibold tracking-[0.12em] uppercase">
                          Your note
                        </span>
                        {bookmark.note}
                      </button>
                    ) : null}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed px-6 py-16 text-center">
          <span className="bg-primary/10 text-primary flex size-14 items-center justify-center rounded-full">
            <BookMarked className="size-6" strokeWidth={1.5} />
          </span>
          <h2 className="mt-5 font-serif text-xl font-semibold">
            Keep the verses that stay with you
          </h2>
          <p className="text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed">
            Tap the bookmark icon while reading. You can add a private note to any saved verse and
            find it here later.
          </p>
          <Button asChild className="mt-6">
            <Link href="/bhagavad-gita/1/1">Begin reading</Link>
          </Button>
        </div>
      )}

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Note on {editing?.reference}</DialogTitle>
            <DialogDescription>A private reflection, saved only in this browser.</DialogDescription>
          </DialogHeader>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="What does this verse bring up for you?"
            rows={6}
            className="bg-background focus-visible:border-ring focus-visible:ring-ring/40 w-full resize-none rounded-lg border px-3 py-2.5 font-serif text-sm leading-relaxed outline-none focus-visible:ring-[3px]"
            aria-label="Bookmark note"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={saveNote}>Save note</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
