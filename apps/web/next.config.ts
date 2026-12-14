import type { NextConfig } from "next";

// STATIC_EXPORT=1 produces a fully static site for GitHub Pages.
// SITE_BASE_PATH sets the subpath for project Pages sites (e.g. /learning-mangment-system).
const isExport = process.env.STATIC_EXPORT === "1";
const rawBasePath =
  process.env.SITE_BASE_PATH !== undefined
    ? process.env.SITE_BASE_PATH
    : isExport
      ? "/learning-mangment-system"
      : "";
const normalizedBasePath = rawBasePath.replace(/\/+$/, "");
const basePath = isExport && normalizedBasePath ? normalizedBasePath : undefined;

const nextConfig: NextConfig = {
  ...(isExport
    ? {
        output: "export" as const,
        trailingSlash: true,
      }
    : {}),
  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath,
        env: {
          NEXT_PUBLIC_BASE_PATH: basePath,
        },
      }
    : {}),
  distDir: process.env.NEXT_DIST_DIR || ".next",
  transpilePackages: ["@avigenx/shared"],
  images: {
    unoptimized: isExport,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
};

export default nextConfig;
