import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <BrandMark className="text-accent size-12" />
      <p className="verse-label text-primary-ink mt-6">404</p>
      <h1 className="mt-2 font-serif text-3xl tracking-tight">This page has wandered off</h1>
      <p className="text-muted-foreground mt-3 max-w-sm text-sm leading-relaxed">
        The verse or chapter you are looking for may have moved. Try searching the library, or
        return to the beginning.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="size-4" />
            Return home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/search">
            <Search className="size-4" />
            Search the library
          </Link>
        </Button>
      </div>
    </div>
  );
}
