"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookMarked, ChevronDown, LibraryBig, Menu, Search } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { SearchCommand } from "@/components/search-command";
import { SettingsSheet } from "@/components/settings-sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export interface NavScripture {
  slug: string;
  title: string;
  nativeTitle: string;
  singlePage: boolean;
  sections: { number: string; name: string }[];
}

function chaptersLink(slug: string, section?: string) {
  return section ? `/${slug}/${section}` : `/${slug}`;
}

function NavLinks({
  scriptures,
  onNavigate,
  compact = false,
}: {
  scriptures: NavScripture[];
  onNavigate?: () => void;
  compact?: boolean;
}) {
  return (
    <div className={cn("space-y-6", compact && "space-y-5")}>
      {scriptures.map((scripture) => (
        <section key={scripture.slug} data-scripture={scripture.slug}>
          <div className="mb-2 flex items-baseline justify-between gap-3">
            <Link
              href={`/${scripture.slug}`}
              onClick={onNavigate}
              className="flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[var(--scripture-accent)]"
            >
              <span
                className="size-1.5 rounded-full bg-[var(--scripture-accent)]"
                aria-hidden="true"
              />
              {scripture.title}
            </Link>
            <span className="font-sanskrit text-muted-foreground text-xs">
              {scripture.nativeTitle}
            </span>
          </div>
          {scripture.singlePage ? (
            <Link
              href={`/${scripture.slug}`}
              onClick={onNavigate}
              className="text-muted-foreground hover:bg-muted hover:text-foreground block rounded-md px-2 py-1.5 text-sm transition-colors"
            >
              Read the complete text
            </Link>
          ) : (
            <div className="grid grid-cols-3 gap-1">
              {scripture.sections.map((section) => (
                <Link
                  key={section.number}
                  href={chaptersLink(scripture.slug, section.number)}
                  onClick={onNavigate}
                  className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs transition-colors"
                  title={section.name}
                >
                  <span className="text-muted-foreground/70 font-mono text-[10px] tabular-nums">
                    {section.number}
                  </span>
                  <span className="truncate">{section.name}</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

export function SiteHeaderClient({ scriptures }: { scriptures: NavScripture[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="border-border/70 bg-background/88 supports-[backdrop-filter]:bg-background/78 sticky top-0 z-40 border-b backdrop-blur-xl">
      <div className="mx-auto flex h-[var(--header-height)] max-w-6xl items-center gap-2 px-4 sm:px-6">
        <Link
          href="/"
          className="group focus-visible:ring-ring flex shrink-0 items-center gap-2 rounded-lg py-1 pr-1 focus-visible:ring-2 focus-visible:outline-none"
          aria-label="Sarathi — home"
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1.5 px-2.5">
                Chapters
                <ChevronDown className="text-muted-foreground size-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="max-h-[min(72vh,40rem)] w-80 overflow-y-auto p-2"
            >
              <DropdownMenuLabel className="text-muted-foreground flex items-center gap-2 text-xs font-medium tracking-wide uppercase">
                <LibraryBig className="size-3.5" /> Library
              </DropdownMenuLabel>
              <div className="p-1">
                <NavLinks scriptures={scriptures} compact />
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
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
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open chapter menu"
              >
                <Menu className="size-[18px]" strokeWidth={1.75} />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[88%] overflow-y-auto p-0 sm:max-w-sm">
              <SheetHeader className="border-b px-5 py-5 text-left">
                <SheetTitle className="flex items-center gap-2 font-serif text-xl">
                  <Search className="text-accent size-4" />
                  Explore the library
                </SheetTitle>
                <SheetDescription>Sacred texts, chapter by chapter.</SheetDescription>
              </SheetHeader>
              <div className="p-5">
                <NavLinks scriptures={scriptures} onNavigate={() => setMobileOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
