import Link from "next/link";
import { BookMarked } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BookmarksEmpty() {
  return (
    <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed px-6 py-16 text-center">
      <span className="bg-primary/10 text-primary-ink flex size-14 items-center justify-center rounded-full">
        <BookMarked className="size-6" strokeWidth={1.5} />
      </span>
      <h2 className="mt-5 font-serif text-xl font-semibold">Keep the verses that stay with you</h2>
      <p className="text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed">
        Tap the bookmark icon while reading. You can add a private note to any saved verse and find
        it here later.
      </p>
      <Button asChild className="mt-6">
        <Link href="/bhagavad-gita/1/1">Begin reading</Link>
      </Button>
    </div>
  );
}
