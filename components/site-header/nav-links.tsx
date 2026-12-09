import Link from "next/link";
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

export function NavLinks({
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
              className="flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[var(--scripture-ink)]"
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
                  <span className="text-muted-foreground font-mono text-[10px] tabular-nums">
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
