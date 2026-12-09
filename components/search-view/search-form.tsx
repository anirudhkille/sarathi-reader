import type { FormEvent } from "react";
import { CornerDownLeft, Loader2, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchForm({
  query,
  onQueryChange,
  onSubmit,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
}) {
  return (
    <search className="mt-8 block">
      <form onSubmit={onSubmit} className="relative">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" />
        <Input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Try “duty”, “कर्म”, “self”, or 2.47"
          className="border-border bg-card h-14 rounded-xl pr-24 pl-12 font-serif text-base shadow-sm"
          aria-label="Search verses"
          autoComplete="off"
          spellCheck={false}
        />
        <div className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-1">
          {query ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => onQueryChange("")}
              aria-label="Clear search"
            >
              <X className="size-4" />
            </Button>
          ) : null}
          <Button type="submit" size="sm" className="gap-1.5">
            Go
            <CornerDownLeft className="size-3.5" />
          </Button>
        </div>
      </form>
    </search>
  );
}

export function SearchLoading() {
  return (
    <div className="text-muted-foreground mt-10 flex items-center justify-center gap-2 py-12 text-xs">
      <Loader2 className="size-4 animate-spin" />
      Preparing 2,116 verses…
    </div>
  );
}
