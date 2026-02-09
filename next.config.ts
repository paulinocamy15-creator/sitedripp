import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  turbopack: {
    rules: {
      "src/**/*.{jsx,tsx}": {
        loaders: [
          path.resolve(__dirname, "src/visual-edits/component-tagger-loader.js"),
        ],
      },
    },
  },
};

export default nextConfig;
// Orchids restart: 1770147242909
