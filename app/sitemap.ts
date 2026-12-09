import type { MetadataRoute } from "next";
import { getAllStaticPaths, getLibrary } from "@/lib/data";
import { sectionHref, verseHref } from "@/lib/routes";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/search`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    {
      url: `${siteUrl}/bookmarks`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  const scriptureRoutes: MetadataRoute.Sitemap = getLibrary().map((entry) => ({
    url: `${siteUrl}/${entry.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const contentRoutes: MetadataRoute.Sitemap = getAllStaticPaths().map(({ scripture, path }) => ({
    url: `${siteUrl}${
      path.length === 1 ? sectionHref(scripture, path[0]) : verseHref(scripture, path)
    }`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: path.length === 1 ? 0.7 : 0.6,
  }));

  return [...staticRoutes, ...scriptureRoutes, ...contentRoutes];
}
