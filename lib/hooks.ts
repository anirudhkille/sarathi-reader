"use client";

import * as React from "react";
import { readBookmarks, readProgress, subscribeToStorage } from "@/lib/storage";
import type { Bookmark, ReadingProgress } from "@/lib/types";

export function useMounted() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return mounted;
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = React.useState<Bookmark[]>([]);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const sync = () => {
      setBookmarks(readBookmarks());
      setMounted(true);
    };
    sync();
    return subscribeToStorage(sync);
  }, []);

  return { bookmarks, mounted };
}

export function useProgress() {
  const [progress, setProgress] = React.useState<ReadingProgress>({
    read: {},
    lastRead: null,
  });
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const sync = () => {
      setProgress(readProgress());
      setMounted(true);
    };
    sync();
    return subscribeToStorage(sync);
  }, []);

  return { progress, mounted };
}

export function useScrollProgress() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const value = scrollable > 0 ? window.scrollY / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, value)));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return progress;
}
