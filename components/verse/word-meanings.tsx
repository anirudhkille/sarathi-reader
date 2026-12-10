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
      <div className="border-y py-4">
        <CollapsibleTrigger className="flex w-full items-center justify-between gap-3 text-left">
          <span className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
            <Languages className="size-4" />
            Word meanings
          </span>
          <ChevronDown
            className={cn(
              "text-muted-foreground size-4 transition-transform duration-200 ease-out",
              open && "rotate-180",
            )}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="h-[var(--collapsible-panel-height)] overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0">
          <dl className="divide-border mt-4 divide-y">
            {meanings.map((meaning, index) => (
              <div
                key={`${meaning.meaning}-${index}`}
                className="grid gap-1 py-3 text-sm sm:grid-cols-[minmax(0,12rem)_1fr] sm:gap-4"
              >
                {meaning.word ? (
                  <dt className="font-sanskrit text-foreground">{meaning.word}</dt>
                ) : null}
                <dd
                  className={
                    meaning.word ? "text-muted-foreground" : "text-foreground sm:col-span-2"
                  }
                >
                  {meaning.meaning}
                </dd>
              </div>
            ))}
          </dl>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
