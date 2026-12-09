"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookMarked } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { SearchCommand } from "@/components/search-command";
import { SettingsSheet } from "@/components/settings-sheet";
import { ChaptersMenu } from "@/components/site-header/chapters-menu";
import { MobileNav } from "@/components/site-header/mobile-nav";
import type { NavScripture } from "@/components/site-header/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeaderClient({ scriptures }: { scriptures: NavScripture[] }) {
  const pathname = usePathname();

  return (
    <header className="border-border/70 bg-background/95 sticky top-0 z-40 border-b">
      <div className="mx-auto flex h-[var(--header-height)] max-w-6xl items-center gap-2 px-4 sm:px-6">
        <Link
          href="/"
          className="group focus-visible:ring-ring flex shrink-0 items-center gap-2 rounded-lg py-1 pr-1 focus-visible:ring-2 focus-visible:outline-none"
          aria-label="Sarathi Sacred Reading — home"
        >
          <BrandMark className="text-accent size-7 transition-transform duration-500 group-hover:-rotate-6" />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-tight">Sarathi</span>
            <span className="text-muted-foreground mt-1 hidden text-[9px] font-medium tracking-[0.2em] uppercase sm:block">
              Sacred reading
            </span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label="Main navigation">
          <ChaptersMenu scriptures={scriptures} />
          <Link
            href="/search"
            className={cn(
              "text-muted-foreground hover:bg-muted hover:text-foreground rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors",
              pathname === "/search" && "bg-muted text-foreground",
            )}
          >
            Search
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-0.5">
          <SearchCommand className="text-foreground hover:bg-muted sm:border-border/80 sm:bg-card/60 sm:text-muted-foreground w-9 border-transparent bg-transparent px-0 sm:w-auto sm:px-3" />
          <Button variant="ghost" size="icon" asChild>
            <Link href="/bookmarks" aria-label="Bookmarks" title="Bookmarks">
              <BookMarked className="size-[18px]" strokeWidth={1.75} />
            </Link>
          </Button>
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <SettingsSheet />
          <MobileNav scriptures={scriptures} />
        </div>
      </div>
    </header>
  );
}
