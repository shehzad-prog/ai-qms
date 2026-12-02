import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `standalone` is only needed for the Docker image (see frontend/Dockerfile).
  // Vercel manages its own output, and Next 16 + Turbopack on Vercel fails with
  // "ENOENT: .next/next-server.js.nft.json" when standalone output is enabled.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
};

export default nextConfig;
