import { getLibrary } from "@/lib/data";
import type { NavScripture } from "@/components/site-header/nav-links";
import { SiteHeaderClient } from "@/components/site-header-client";

export function SiteHeader() {
  const library = getLibrary();
  const nav: NavScripture[] = library.map((scripture) => ({
    slug: scripture.slug,
    title: scripture.title,
    nativeTitle: scripture.nativeTitle,
    singlePage: Boolean(scripture.singlePage),
    sections: scripture.chapters.map((chapter) => ({
      number: String(chapter.number),
      name: chapter.transliterated || chapter.englishName,
    })),
  }));

  return <SiteHeaderClient scriptures={nav} />;
}
