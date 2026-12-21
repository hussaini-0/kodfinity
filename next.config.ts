import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // The portfolio pages were retired; send old links somewhere useful.
  async redirects() {
    return [
      { source: "/work", destination: "/services", permanent: true },
      { source: "/work/:slug*", destination: "/services", permanent: true },
    ];
  },
  partialPrefetching: true,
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
