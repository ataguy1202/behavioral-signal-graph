import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/behavioral-signal-graph" : "",
  assetPrefix: isProd ? "/behavioral-signal-graph/" : "",
};

export default nextConfig;
