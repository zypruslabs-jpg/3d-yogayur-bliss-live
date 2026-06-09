import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["images.unsplash.com", "cdn.sanity.io"],
  },
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
