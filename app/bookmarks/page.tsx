import type { Metadata } from "next";
import { BookmarksView } from "@/components/bookmarks-view";
import { getLibrary } from "@/lib/data";

export const metadata: Metadata = {
  title: "Bookmarks",
  description: "Verses you have saved across the Sarathi library.",
};

export default function BookmarksPage() {
  const scriptures = getLibrary().map(({ slug, title }) => ({ slug, title }));

  return <BookmarksView scriptures={scriptures} />;
}
