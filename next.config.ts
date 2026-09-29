import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build to plain HTML/CSS/JS in /out so the site can be hosted anywhere.
  output: "export",
  turbopack: { root: __dirname },
  trailingSlash: true,
  images: {
    // Photos in /public/img are already resized and compressed to WebP.
    unoptimized: true,
  },
};

export default nextConfig;
