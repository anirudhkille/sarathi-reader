import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/search-index.json",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/chapter/:id",
        destination: "/bhagavad-gita/:id",
        permanent: true,
      },
      {
        source: "/chapter/:id/verse/:verse",
        destination: "/bhagavad-gita/:id/:verse",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
