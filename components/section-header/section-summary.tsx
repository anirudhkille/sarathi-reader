"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export function SectionSummary({ summary, label }: { summary?: string; label: string }) {
  const [open, setOpen] = React.useState(false);
  if (!summary) return null;

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mt-7">
      <div className="border-y py-4">
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-3 text-left"
            aria-expanded={open}
          >
            <span className="text-sm font-medium">{label} summary</span>
            <ChevronDown
              className={cn(
                "text-muted-foreground size-4 transition-transform duration-300",
                open && "rotate-180",
              )}
            />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
          <p className="reading-text text-foreground/85 mt-4 max-w-2xl text-[0.98rem] leading-relaxed">
            {summary}
          </p>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
