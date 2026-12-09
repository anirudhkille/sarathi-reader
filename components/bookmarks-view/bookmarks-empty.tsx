import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function BookmarksEmpty() {
  return (
    <div className="mt-10 border-t pt-8">
      <h2 className="font-serif text-xl font-semibold">No bookmarks yet</h2>
      <p className="text-muted-foreground mt-2 max-w-md text-sm leading-relaxed">
        Use the bookmark button while reading. You can add a note to any saved verse. Bookmarks and
        notes stay in this browser.
      </p>
      <Link href="/bhagavad-gita/1/1" className={buttonVariants({ className: "mt-6" })}>
        Read verse 1.1
      </Link>
    </div>
  );
}
