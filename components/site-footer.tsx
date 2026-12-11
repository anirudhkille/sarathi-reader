import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export function SiteFooter() {
  return (
    <footer className="border-border/70 mt-20 border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
            <BrandMark className="text-accent size-5" />
            Sarathi
          </Link>
          <p className="text-muted-foreground mt-2 max-w-sm text-xs leading-relaxed">
            A reader for Sanskrit and Awadhi texts. Bookmarks and reading progress stay on this
            device.
          </p>
        </div>
        <div className="text-muted-foreground flex flex-wrap gap-x-5 gap-y-2 text-xs">
          <Link href="/search" className="hover:text-foreground">
            Search
          </Link>
          <Link href="/bookmarks" className="hover:text-foreground">
            Bookmarks
          </Link>
          <Link href="/bhagavad-gita" className="hover:text-foreground">
            Bhagavad Gita
          </Link>
          <a
            href="https://github.com/gita/gita"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            Data credits
          </a>
        </div>
      </div>
      <div className="border-border/50 border-t">
        <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 text-[11px] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Sanskrit and transliteration are public domain. Translation credits appear beneath each
            verse.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              Built by{" "}
              <a
                href="https://www.anirudhkille.com/"
                target="_blank"
                rel="me noreferrer"
                className="text-foreground underline-offset-4 hover:underline"
              >
                Anirudh Kille
              </a>
            </span>
            <nav aria-label="Author links" className="flex gap-4">
              <a
                href="https://www.anirudhkille.com/"
                target="_blank"
                rel="me noreferrer"
                className="hover:text-foreground underline-offset-4 hover:underline"
              >
                Website
              </a>
              <a
                href="https://www.linkedin.com/in/anirudh-kille"
                target="_blank"
                rel="me noreferrer"
                className="hover:text-foreground underline-offset-4 hover:underline"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/anirudhkille"
                target="_blank"
                rel="me noreferrer"
                className="hover:text-foreground underline-offset-4 hover:underline"
              >
                GitHub
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
