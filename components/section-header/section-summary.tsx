"use client";

import * as React from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export function SectionSummary({ summary, label }: { summary?: string; label: string }) {
  const [open, setOpen] = React.useState(false);
  if (!summary) return null;

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mt-7">
      <div className="bg-secondary/35 rounded-xl border p-4 sm:p-5">
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-3 text-left"
            aria-expanded={open}
          >
            <span className="flex items-center gap-2">
              <span className="verse-label text-muted-foreground">
                About this {label.toLowerCase()}
              </span>
              <ChevronRight className="text-muted-foreground/50 size-3.5" />
            </span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--scripture-accent)]">
              {open ? "Close" : "Read summary"}
              <ChevronDown
                className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
              />
            </span>
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
          <p className="reading-text text-foreground/85 mt-4 max-w-2xl text-[0.98rem] leading-relaxed">
            {summary}
          </p>
        </CollapsibleContent>
        {!open ? (
          <p className="text-muted-foreground mt-3 line-clamp-2 text-sm leading-relaxed">
            {summary}
          </p>
        ) : null}
      </div>
    </Collapsible>
  );
}
