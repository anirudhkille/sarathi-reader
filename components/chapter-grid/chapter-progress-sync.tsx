"use client";

import { useEffect } from "react";
import { useProgress } from "@/lib/hooks";
import { chapterVerseIdsByCount, countReadVerses, percentRead } from "@/lib/progress";

export function ChapterProgressSync() {
  const { progress, mounted } = useProgress();

  useEffect(() => {
    if (!mounted) return;

    for (const card of document.querySelectorAll<HTMLElement>("[data-chapter-card]")) {
      const slug = card.dataset.slug;
      const chapter = Number(card.dataset.chapter);
      const total = Number(card.dataset.total);
      if (!slug || !chapter || !total) continue;

      const read = countReadVerses(chapterVerseIdsByCount(slug, chapter, total), progress.read);
      const percent = percentRead(read, total);
      const complete = read === total;
      const status = card.querySelector<HTMLElement>("[data-chapter-status]");
      const bar = card.querySelector<HTMLProgressElement>("[data-chapter-progress]");
      const arrow = card.querySelector<HTMLElement>("[data-chapter-arrow]");
      const badge = card.querySelector<HTMLElement>("[data-chapter-complete]");

      if (status) status.textContent = `${percent}% read`;
      if (bar) {
        bar.value = percent;
        bar.setAttribute("aria-label", `${read} of ${total} verses read`);
      }
      if (arrow) arrow.hidden = complete;
      if (badge) badge.hidden = !complete;
    }
  }, [mounted, progress]);

  return null;
}
