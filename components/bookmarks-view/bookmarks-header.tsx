import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BookmarksHeader({ count }: { count: number }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="verse-label text-primary-ink">Your collection</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
          Bookmarks
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">
          {count === 0
            ? "Verses you save will live here, on this device."
            : `${count} saved ${count === 1 ? "verse" : "verses"} across the library.`}
        </p>
      </div>
      <Button variant="outline" asChild>
        <Link href="/search">
          <Search className="size-4" />
          Find a verse
        </Link>
      </Button>
    </div>
  );
}
