import type { NextConfig } from "next";

/**
 * Smart Study Companion — landing page config.
 *
 * Dev/preview: plain app served at root (no base path).
 * Static export (GitHub Pages): set NEXT_OUTPUT_EXPORT=1 and
 * NEXT_PUBLIC_BASE_PATH="/<repo-name>" in CI; the site is exported to
 * ./out with the correct asset prefix.
 */
const isExport = process.env.NEXT_OUTPUT_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isExport
    ? {
        output: "export" as const,
        basePath,
        images: { unoptimized: true },
      }
    : {}),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
