import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sectionHref } from "@/lib/routes";

export function SectionProgressCard({
  slug,
  chapterNumber,
  verseCount,
  sectionLabel,
  read,
  percent,
}: {
  slug: string;
  chapterNumber: number | string;
  verseCount: number;
  sectionLabel: string;
  read: number;
  percent: number;
}) {
  return (
    <div className="bg-card/60 w-full shrink-0 rounded-xl border p-4 sm:w-48">
      <div className="flex items-baseline justify-between">
        <span className="verse-label text-muted-foreground">Progress</span>
        <span className="text-muted-foreground font-mono text-xs tabular-nums">{percent}%</span>
      </div>
      <div className="bg-primary/15 mt-2.5 h-1.5 overflow-hidden rounded-full">
        <div
          className="bg-primary h-full rounded-full transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-muted-foreground mt-2.5 text-[11px]">
        {read} of {verseCount} verses read
      </p>
      <Button size="sm" className="mt-3 w-full" asChild>
        <Link href={sectionHref(slug, chapterNumber)}>
          <BookOpen className="size-3.5" />
          Read {sectionLabel.toLowerCase()}
        </Link>
      </Button>
    </div>
  );
}
