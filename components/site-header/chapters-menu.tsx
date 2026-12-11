"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { NavLinks, type NavScripture } from "@/components/site-header/nav-links";

export function ChaptersMenu({ scriptures }: { scriptures: NavScripture[] }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);

  function close() {
    detailsRef.current?.removeAttribute("open");
    setOpen(false);
  }

  return (
    <details
      ref={detailsRef}
      className="group relative"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex cursor-pointer list-none items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
        Chapters
        <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" />
      </summary>
      {open ? (
        <div className="bg-popover text-popover-foreground absolute top-full left-0 z-50 mt-2 max-h-[min(72vh,40rem)] w-80 overflow-y-auto rounded-xl border p-2 shadow-md">
          <p className="text-muted-foreground px-2 py-1.5 text-xs font-medium">Library</p>
          <div className="p-1">
            <NavLinks scriptures={scriptures} onNavigate={close} compact />
          </div>
        </div>
      ) : null}
    </details>
  );
}
