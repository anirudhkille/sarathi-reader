"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import type { VerseNavigation } from "@/lib/types";

const SWIPE_THRESHOLD = 64;
const SWIPE_RATIO = 1.4;

function isTypingTarget(target: EventTarget | null) {
  const element = target as HTMLElement | null;
  return (
    element?.tagName === "INPUT" ||
    element?.tagName === "TEXTAREA" ||
    element?.isContentEditable ||
    Boolean(element?.closest("[role='dialog']"))
  );
}

export function useVerseNavigation({
  previous,
  next,
}: {
  previous: VerseNavigation | null;
  next: VerseNavigation | null;
}) {
  const router = useRouter();
  const touchStart = React.useRef<{ x: number; y: number } | null>(null);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) return;
      if (event.key === "ArrowLeft" && previous) router.push(previous.href);
      if (event.key === "ArrowRight" && next) router.push(next.href);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, previous, router]);

  function onTouchStart(event: React.TouchEvent) {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function onTouchEnd(event: React.TouchEvent) {
    if (!touchStart.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy) * SWIPE_RATIO) return;
    if (dx > 0 && previous) router.push(previous.href);
    if (dx < 0 && next) router.push(next.href);
  }

  return { onTouchStart, onTouchEnd };
}
