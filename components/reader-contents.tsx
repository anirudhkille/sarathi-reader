import { ContentsList } from "@/components/reader/contents-list";
import { ContentsSheet } from "@/components/reader/contents-sheet";
import type { Chapter, Verse } from "@/lib/types";

export function ReaderContents(props: {
  slug: string;
  title: string;
  chapters: Chapter[];
  verses: Verse[];
  activeChapter: string;
  activeVerse: string;
  sectionLabel: string;
}) {
  return (
    <>
      <aside className="hidden lg:block" data-scripture={props.slug}>
        <div className="sticky top-[calc(var(--header-height)+1.5rem)] max-h-[calc(100svh-var(--header-height)-3rem)] overflow-y-auto pr-4">
          <ContentsList {...props} />
        </div>
      </aside>

      <ContentsSheet scripture={props.slug}>
        <ContentsList {...props} />
      </ContentsSheet>
    </>
  );
}
