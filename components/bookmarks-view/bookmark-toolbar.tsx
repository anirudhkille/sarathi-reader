import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function BookmarkToolbar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  scriptures,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  filter: string;
  onFilterChange: (value: string) => void;
  scriptures: { slug: string; title: string }[];
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search your bookmarks"
          className="pl-9"
          aria-label="Search bookmarks"
        />
      </div>
      <div className="no-scrollbar overflow-x-auto pb-1">
        <ToggleGroup
          type="single"
          value={filter}
          onValueChange={(value) => value && onFilterChange(value)}
          size="sm"
          className="w-max"
          aria-label="Filter bookmarks by scripture"
        >
          <ToggleGroupItem value="all">All</ToggleGroupItem>
          {scriptures.map((scripture) => (
            <ToggleGroupItem key={scripture.slug} value={scripture.slug}>
              {scripture.title.replace(" Gita", "")}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  );
}
