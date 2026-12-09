"use client";

import * as React from "react";
import { toast } from "sonner";
import { useBookmarks, useProgress } from "@/lib/hooks";
import { copyToClipboard } from "@/lib/clipboard";
import { composeVerseText } from "@/lib/verse";
import { saveLastRead, setVerseRead, toggleBookmark } from "@/lib/storage";
import type { Chapter, Verse } from "@/lib/types";

interface SessionOptions {
  slug: string;
  title: string;
  chapter: Chapter;
  verse: Verse;
  reference: string;
  translation: string;
}

export function useRememberVerse({
  slug,
  title,
  verse,
  reference,
}: Pick<SessionOptions, "slug" | "title" | "verse" | "reference">) {
  React.useEffect(() => {
    saveLastRead({
      scripture: slug,
      path: verse.path,
      title,
      reference,
      updatedAt: Date.now(),
    });
  }, [reference, slug, title, verse.path]);
}

export function useVerseActions({
  slug,
  title,
  chapter,
  verse,
  reference,
  translation,
}: SessionOptions) {
  const { bookmarks, mounted: bookmarksReady } = useBookmarks();
  const { progress, mounted: progressReady } = useProgress();
  const isBookmarked = bookmarksReady && bookmarks.some((item) => item.id === verse.id);
  const isRead = progressReady && Boolean(progress.read[verse.id]);

  function handleBookmark() {
    const added = toggleBookmark({
      id: verse.id,
      scripture: slug,
      path: verse.path,
      title: `${reference} · ${chapter.englishName}`,
      reference,
      sanskrit: verse.sanskrit,
      translation,
      createdAt: Date.now(),
    });
    toast.success(added ? "Bookmarked" : "Bookmark removed", {
      description: added ? reference : undefined,
    });
  }

  async function handleCopy() {
    const text = composeVerseText({
      sanskrit: verse.sanskrit,
      transliteration: verse.transliteration,
      translation,
      title,
      reference,
    });
    const copied = await copyToClipboard(text);
    toast[copied ? "success" : "error"](copied ? "Verse copied" : "Could not copy this verse");
  }

  async function handleShare() {
    const shareData = {
      title: `${reference} · ${title}`,
      text: `${verse.sanskrit}\n\n${translation}`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
      }
    }
    const copied = await copyToClipboard(shareData.url);
    toast[copied ? "success" : "error"](copied ? "Link copied" : "Could not share this verse");
  }

  function handleRead() {
    setVerseRead(verse.id, !isRead);
    toast.success(isRead ? "Marked as unread" : "Marked as read", {
      description: isRead ? undefined : reference,
    });
  }

  return { isBookmarked, isRead, handleBookmark, handleCopy, handleShare, handleRead };
}
