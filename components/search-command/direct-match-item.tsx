import { CornerDownLeft } from "lucide-react";
import { CommandItem } from "@/components/ui/command";
import type { SearchEntry } from "@/lib/types";

export function DirectMatchItem({ entry, onSelect }: { entry: SearchEntry; onSelect: () => void }) {
  return (
    <CommandItem value={`direct-${entry.id}`} onSelect={onSelect} className="gap-3 py-3">
      <span className="bg-primary/10 text-primary-ink flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold">
        {entry.path[0]}.{entry.path[1]}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{entry.reference}</span>
        <span className="text-muted-foreground block truncate text-xs">{entry.scriptureTitle}</span>
      </span>
      <CornerDownLeft className="text-muted-foreground size-3.5" />
    </CommandItem>
  );
}
