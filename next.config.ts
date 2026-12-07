import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  agentRules: false,
  // `npm run dev` binds 0.0.0.0; without these, pages opened via 127.0.0.1 or a LAN IP don't hydrate in dev.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*"],
};

export default nextConfig;
