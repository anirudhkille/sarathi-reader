"use client";

import * as React from "react";
import { toast } from "sonner";

export function useRecitationScroll() {
  const [playing, setPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(24);

  React.useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();

    const step = (now: number) => {
      const delta = Math.min(64, now - last);
      last = now;
      window.scrollBy(0, (speed * delta) / 1000);
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setPlaying(false);
        return;
      }
      frame = window.requestAnimationFrame(step);
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [playing, speed]);

  function toggle() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!playing && reduced) {
      toast.info("Auto-scroll is paused because reduced motion is enabled.");
      return;
    }
    setPlaying((value) => !value);
  }

  return { playing, speed, setSpeed, toggle };
}
