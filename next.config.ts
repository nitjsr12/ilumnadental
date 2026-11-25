import type { NextConfig } from "next";

const treatmentSlugRedirects = [
  ["hip-joint-treatment", "invisalign-clear-aligners"],
  ["knee-pain-joint-care", "dental-implants"],
  ["sports-injury-management", "cosmetic-laser-dentistry"],
  ["arthroscopy", "root-canal-treatment"],
  ["joint-replacement", "dentures-crowns-bridges"],
  ["fracture-trauma-care", "general-dentistry"],
] as const;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return treatmentSlugRedirects.map(([from, to]) => ({
      source: `/treatments/${from}`,
      destination: `/treatments/${to}`,
      permanent: true,
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ilumnadental.in",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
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
