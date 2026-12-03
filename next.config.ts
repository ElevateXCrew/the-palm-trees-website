import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    // Vercel free plan limits image transformations — serve files as-is
    // (sources are already optimized WebP).
    unoptimized: true,
  },
};

export default nextConfig;
