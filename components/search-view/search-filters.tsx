import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function SearchFilters({
  filter,
  onFilterChange,
  scriptures,
}: {
  filter: string;
  onFilterChange: (value: string) => void;
  scriptures: { slug: string; title: string }[];
}) {
  return (
    <div className="mt-6">
      <ToggleGroup
        type="single"
        value={filter}
        onValueChange={(value) => value && onFilterChange(value)}
        size="sm"
        className="flex w-full flex-wrap justify-start gap-x-5 gap-y-2"
        aria-label="Filter by scripture"
      >
        <ToggleGroupItem
          value="all"
          className="text-muted-foreground hover:text-foreground data-[state=on]:text-foreground data-[state=on]:decoration-primary h-auto rounded-none px-0 text-sm underline-offset-8 hover:bg-transparent hover:underline data-[state=on]:bg-transparent data-[state=on]:underline data-[state=on]:decoration-2"
        >
          All texts
        </ToggleGroupItem>
        {scriptures.map((scripture) => (
          <ToggleGroupItem
            key={scripture.slug}
            value={scripture.slug}
            className="text-muted-foreground hover:text-foreground data-[state=on]:text-foreground data-[state=on]:decoration-primary h-auto rounded-none px-0 text-sm underline-offset-8 hover:bg-transparent hover:underline data-[state=on]:bg-transparent data-[state=on]:underline data-[state=on]:decoration-2"
          >
            {scripture.title}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

export function SearchSuggestions({ onPick }: { onPick: (value: string) => void }) {
  return (
    <div className="mt-12 border-t pt-6">
      <p className="text-sm font-medium">Examples</p>
      <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
        Search the original text, transliteration and both translation languages.
      </p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        {["duty", "कर्म", "self", "Rama", "fear", "2.47"].map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => onPick(term)}
            className="text-muted-foreground decoration-border hover:text-foreground hover:decoration-primary text-sm underline underline-offset-4 transition-colors"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
