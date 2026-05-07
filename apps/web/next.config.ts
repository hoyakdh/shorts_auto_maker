import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@shorts/ai", "@shorts/db", "@shorts/shared"],
};

export default nextConfig;
