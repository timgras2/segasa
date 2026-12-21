import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  // Static export for GitHub Pages / custom domain hosting
  output: "export",
  // Custom domain (segasa.nl) serves from root, so no basePath needed.
  // For default GitHub Pages URL (username.github.io/repo), set:
  // basePath: "/repo-name",
  // assetPrefix: "/repo-name",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
