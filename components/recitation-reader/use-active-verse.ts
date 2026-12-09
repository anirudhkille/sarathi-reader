"use client";

import * as React from "react";
import type { Verse } from "@/lib/types";

export function useActiveVerse(verses: Verse[]) {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const nodes = verses
      .map((verse) => document.getElementById(`verse-${verse.path[0]}`))
      .filter((node): node is HTMLElement => Boolean(node));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number(visible.target.getAttribute("data-index"));
        if (!Number.isNaN(index)) setCurrent(index);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.25, 0.6, 1] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [verses]);

  return current;
}
