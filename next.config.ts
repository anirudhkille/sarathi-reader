import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
