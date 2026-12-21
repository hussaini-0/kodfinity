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
  // Baseline security headers for every page.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Nobody can embed the site in a frame (clickjacking), plugins and <base> hijacks are off,
          // and the only place a form may post to is this site or Formspree.
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self' https://formspree.io; upgrade-insecure-requests",
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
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
