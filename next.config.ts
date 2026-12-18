import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Firebase Hosting (project bsassin-port). The site has no
  // server features, so everything is prerendered into ./out at build time.
  // cacheComponents and partialPrefetching are not supported with output: "export".
  output: "export",
  images: {
    // Firebase Hosting has no image optimizer; serve the files from /public as-is.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
