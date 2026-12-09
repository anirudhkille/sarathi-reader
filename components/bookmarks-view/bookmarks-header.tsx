import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BookmarksHeader({ count }: { count: number }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Bookmarks</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          {count === 0
            ? "Saved verses and notes from this device."
            : `${count} saved ${count === 1 ? "verse" : "verses"}.`}
        </p>
      </div>
      <Button variant="outline" asChild>
        <Link href="/search">
          <Search className="size-4" />
          Search verses
        </Link>
      </Button>
    </div>
  );
}
