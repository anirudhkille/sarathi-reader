"use client";

import { Search } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SearchDialog = dynamic(
  () => import("@/components/search-command/search-dialog").then((module) => module.SearchDialog),
  { ssr: false },
);

export function SearchCommand({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => setOpen(true)}
        className={cn(
          "border-border/80 bg-card/60 text-muted-foreground h-9 justify-start gap-2 px-3",
          className,
        )}
        aria-label="Search all scriptures. Search ⌘ K"
      >
        <Search className="size-4" strokeWidth={1.75} />
        <span className="hidden sm:inline">Search</span>
        <kbd className="bg-muted/60 text-muted-foreground ml-auto hidden items-center gap-0.5 rounded border px-1.5 py-0.5 font-sans text-[10px] font-medium sm:inline-flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      {open ? <SearchDialog open={open} onOpenChange={setOpen} /> : null}
    </>
  );
}
