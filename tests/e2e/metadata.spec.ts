import { expect, test } from "@playwright/test";

const assets = [
  ["/favicon.ico", "image/x-icon"],
  ["/icon.svg", "image/svg+xml"],
  ["/icon1.png", "image/png"],
  ["/apple-icon.png", "image/png"],
  ["/icons/icon-192.png", "image/png"],
  ["/icons/icon-512.png", "image/png"],
  ["/icons/icon-maskable-192.png", "image/png"],
  ["/icons/icon-maskable-512.png", "image/png"],
  ["/opengraph-image", "image/png"],
  ["/twitter-image", "image/png"],
] as const;

test.describe("icons and social metadata", () => {
  test("serves app icons and the web manifest", async ({ request }) => {
    for (const [path, contentType] of assets) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
      expect(response.headers()["content-type"], path).toContain(contentType);
    }

    const manifestResponse = await request.get("/manifest.webmanifest");
    expect(manifestResponse.status()).toBe(200);
    expect(manifestResponse.headers()["content-type"]).toContain("application/manifest+json");

    const manifest = await manifestResponse.json();
    expect(manifest.icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ src: "/icons/icon-192.png", sizes: "192x192" }),
        expect.objectContaining({ src: "/icons/icon-512.png", sizes: "512x512" }),
        expect.objectContaining({ src: "/icons/icon-maskable-512.png", purpose: "maskable" }),
      ]),
    );
  });

  test("exposes canonical icons and social images", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /^https?:\/\/[^/]+\/?$/,
    );
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
      "href",
      /manifest\.webmanifest/,
    );
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
      "href",
      /apple-icon/,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/,
    );
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
      "content",
      /twitter-image/,
    );
    await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute(
      "content",
      "YVOV12qqhJ2yZXp3RRA6HHk-_YDMHPn4Hvyq7b4JBAM",
    );

    await page.goto("/bhagavad-gita/2/47");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/bhagavad-gita\/2\/47$/,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og\?/);
  });

  test("links to the author's site and profiles", async ({ page }) => {
    await page.goto("/");
    const authorLinks = page
      .getByRole("contentinfo")
      .getByRole("navigation", { name: "Author links" });

    await expect(authorLinks.getByRole("link", { name: "Website" })).toHaveAttribute(
      "href",
      "https://www.anirudhkille.com/",
    );
    await expect(authorLinks.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/anirudh-kille",
    );
    await expect(authorLinks.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/anirudhkille",
    );
  });
});
