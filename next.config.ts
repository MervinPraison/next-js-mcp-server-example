import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    mcpServer: true, // Enable built-in MCP server
  },
  reactStrictMode: true,
};

export default nextConfig;
