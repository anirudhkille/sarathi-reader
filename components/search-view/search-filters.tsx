import { Sparkles } from "lucide-react";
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
    <div className="no-scrollbar mt-4 flex items-start gap-3 overflow-x-auto pb-1">
      <ToggleGroup
        type="single"
        value={filter}
        onValueChange={(value) => value && onFilterChange(value)}
        size="sm"
        className="w-max"
        aria-label="Filter by scripture"
      >
        <ToggleGroupItem value="all">All texts</ToggleGroupItem>
        {scriptures.map((scripture) => (
          <ToggleGroupItem key={scripture.slug} value={scripture.slug}>
            {scripture.title.replace(" Gita", "")}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

export function SearchSuggestions({ onPick }: { onPick: (value: string) => void }) {
  return (
    <div className="bg-card/50 mt-12 rounded-2xl border px-6 py-10 text-center">
      <Sparkles className="text-accent mx-auto size-5" />
      <p className="mt-3 font-serif text-lg font-semibold">Begin with a word or a feeling</p>
      <p className="text-muted-foreground mx-auto mt-1.5 max-w-sm text-xs leading-relaxed">
        The search reaches across original text, pronunciation and both translation languages.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {["duty", "कर्म", "self", "Rama", "fear", "2.47"].map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => onPick(term)}
            className="bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground rounded-full border px-3 py-1.5 text-xs transition-colors"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
