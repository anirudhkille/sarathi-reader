import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "@/lib/site";

describe("resolveSiteUrl", () => {
  it("prefers the configured public URL and strips trailing slashes", () => {
    expect(
      resolveSiteUrl({
        NEXT_PUBLIC_SITE_URL: "https://example.com///",
        VERCEL_PROJECT_PRODUCTION_URL: "sarathi-reader.vercel.app",
        NODE_ENV: "production",
      }),
    ).toBe("https://example.com");
  });

  it("uses the Vercel production domain at build time", () => {
    expect(
      resolveSiteUrl({
        VERCEL_PROJECT_PRODUCTION_URL: "sarathi-reader.vercel.app",
        NODE_ENV: "production",
      }),
    ).toBe("https://sarathi-reader.vercel.app");
  });

  it("ignores empty environment values", () => {
    expect(
      resolveSiteUrl({
        NEXT_PUBLIC_SITE_URL: "  ",
        VERCEL_PROJECT_PRODUCTION_URL: "",
        NODE_ENV: "production",
      }),
    ).toBe("https://sarathi-reader.vercel.app");
  });

  it("falls back to localhost only in development", () => {
    expect(resolveSiteUrl({ NODE_ENV: "development" })).toBe("http://localhost:3000");
    expect(resolveSiteUrl({ NODE_ENV: "production" })).toBe("https://sarathi-reader.vercel.app");
  });
});
