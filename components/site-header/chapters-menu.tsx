"use client";

import { useRef } from "react";
import { ChevronDown, LibraryBig } from "lucide-react";
import { NavLinks, type NavScripture } from "@/components/site-header/nav-links";

export function ChaptersMenu({ scriptures }: { scriptures: NavScripture[] }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  function close() {
    detailsRef.current?.removeAttribute("open");
  }

  return (
    <details ref={detailsRef} className="group relative">
      <summary className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex cursor-pointer list-none items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
        Chapters
        <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" />
      </summary>
      <div className="bg-popover text-popover-foreground absolute top-full left-0 z-50 mt-2 max-h-[min(72vh,40rem)] w-80 overflow-y-auto rounded-lg border p-2 shadow-md">
        <p className="text-muted-foreground flex items-center gap-2 px-2 py-1.5 text-xs font-medium tracking-wide uppercase">
          <LibraryBig className="size-3.5" /> Library
        </p>
        <div className="p-1">
          <NavLinks scriptures={scriptures} onNavigate={close} compact />
        </div>
      </div>
    </details>
  );
}
