"use client";

import Link from "next/link";
import { BookOpen, ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useProgress } from "@/lib/hooks";
import { verseHref } from "@/lib/routes";

export function ContinueReading() {
  const { progress, mounted } = useProgress();
  const last = progress.lastRead;

  if (!mounted || !last) return null;
  const singlePage = last.scripture === "hanuman-chalisa";

  return (
    <Link
      href={verseHref(last.scripture, last.path, singlePage)}
      className={buttonVariants({
        variant: "outline",
        size: "lg",
        className: "group bg-card h-11 max-w-full gap-2.5 px-6",
      })}
    >
      <BookOpen className="text-primary-ink size-4" strokeWidth={1.75} />
      <span className="truncate">
        <span className="text-muted-foreground">Continue</span>{" "}
        <span className="font-medium">{last.reference}</span>
      </span>
      <ChevronRight className="text-muted-foreground size-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
