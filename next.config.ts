import type { NextConfig } from "next";

/** GITHUB_PAGES=1 gera um site estático (pasta out/) servido numa subpasta; sem isso, comportamento normal. */
const isPages = process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  ...(isPages ? { output: "export" as const, basePath: process.env.NEXT_PUBLIC_BASE_PATH, trailingSlash: true } : {}),
  images: { unoptimized: isPages },
};

export default nextConfig;
