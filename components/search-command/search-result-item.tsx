import { CommandItem } from "@/components/ui/command";
import type { SearchEntry } from "@/lib/types";

export function SearchResultItem({
  entry,
  onSelect,
}: {
  entry: SearchEntry;
  onSelect: () => void;
}) {
  return (
    <CommandItem
      value={`${entry.id}-${entry.reference}`}
      onSelect={onSelect}
      className="items-start gap-3 py-3"
    >
      <span className="bg-secondary text-muted-foreground mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-semibold tabular-nums">
        {entry.path[0]}.{entry.path[1]}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="text-primary-ink truncate text-xs font-medium">{entry.reference}</span>
          <span className="text-muted-foreground shrink-0 text-[10px] tracking-wide uppercase">
            {entry.scriptureTitle}
          </span>
        </span>
        <span className="font-sanskrit text-foreground mt-0.5 block truncate text-sm">
          {entry.sanskrit.split("\n")[0]}
        </span>
        {entry.en ? (
          <span className="text-muted-foreground mt-0.5 block truncate text-xs">{entry.en}</span>
        ) : null}
      </span>
    </CommandItem>
  );
}
