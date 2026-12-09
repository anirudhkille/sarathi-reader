"use client";

import * as React from "react";
import { ChevronDown, Languages } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { parseWordMeanings } from "@/lib/verse";

export function WordMeanings({ value }: { value?: string }) {
  const [open, setOpen] = React.useState(false);
  const meanings = parseWordMeanings(value);
  if (meanings.length === 0) return null;

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mt-8">
      <div className="bg-secondary/30 rounded-xl border">
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
            aria-expanded={open}
          >
            <span className="text-muted-foreground flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase">
              <Languages className="size-3.5" />
              Word meanings
            </span>
            <ChevronDown
              className={cn(
                "text-muted-foreground size-4 transition-transform duration-300",
                open && "rotate-180",
              )}
            />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent className="border-t px-4 py-4">
          <div className="flex flex-wrap gap-2">
            {meanings.map((meaning, index) => (
              <span
                key={`${meaning.meaning}-${index}`}
                className="bg-card text-muted-foreground rounded-lg px-2.5 py-1.5 text-xs"
              >
                {meaning.word ? (
                  <>
                    <span className="font-sanskrit text-foreground">{meaning.word}</span> —{" "}
                    {meaning.meaning}
                  </>
                ) : (
                  meaning.meaning
                )}
              </span>
            ))}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
