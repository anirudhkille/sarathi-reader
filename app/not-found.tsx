import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col justify-center px-6 py-16">
      <p className="verse-label text-primary-ink">404</p>
      <h1 className="mt-2 font-serif text-3xl tracking-tight">Page not found</h1>
      <p className="text-muted-foreground mt-3 max-w-sm text-sm leading-relaxed">
        The verse or chapter may have moved. Search the library or return to the home page.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="size-4" />
            Go to the library
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/search">
            <Search className="size-4" />
            Search verses
          </Link>
        </Button>
      </div>
    </div>
  );
}
