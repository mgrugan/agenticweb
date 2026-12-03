import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  transpilePackages: ["@iae/shared-types"],
  eslint: { ignoreDuringBuilds: true },
  poweredByHeader: false,
  webpack: (config) => {
    // @iae/shared-types is TS source using ESM-style ".js" import specifiers.
    config.resolve = config.resolve ?? {};
    config.resolve.extensionAlias = {
      ...(config.resolve.extensionAlias ?? {}),
      ".js": [".ts", ".tsx", ".js"],
    };
    return config;
  },
};

export default nextConfig;
