import type { NextConfig } from "next";

// GitHub Pages: статическая сборка + basePath = имя репозитория
const isProd = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(isProd
    ? { basePath: "/dealbot63-dashboard", assetPrefix: "/dealbot63-dashboard/" }
    : {}),
};

export default nextConfig;
