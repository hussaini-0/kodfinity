import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // The portfolio pages were retired; send old links somewhere useful.
  async redirects() {
    return [
      { source: "/work", destination: "/services", permanent: true },
      { source: "/work/:slug*", destination: "/services", permanent: true },
      // Services that became capabilities included in every project.
      { source: "/services/ui-ux-design", destination: "/services", permanent: true },
      { source: "/services/software-quality-assurance", destination: "/services", permanent: true },
      { source: "/services/cloud-devops", destination: "/services", permanent: true },
      { source: "/services/ai-automation", destination: "/services", permanent: true },
      { source: "/services/custom-software-development", destination: "/services/desktop-app-development", permanent: true },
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
