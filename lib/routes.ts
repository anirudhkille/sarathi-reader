export function scriptureHref(slug: string) {
  return `/${slug}`;
}

export function sectionHref(slug: string, section: number | string) {
  return `/${slug}/${encodeURIComponent(String(section))}`;
}

export function verseHref(slug: string, path: string[], singlePage = false) {
  if (singlePage) {
    return `/${slug}#verse-${path[0]}`;
  }
  return `/${slug}/${path.map((segment) => encodeURIComponent(segment)).join("/")}`;
}

export function bookmarksHref() {
  return "/bookmarks";
}

export function searchHref(query?: string) {
  return query ? `/search?q=${encodeURIComponent(query)}` : "/search";
}
