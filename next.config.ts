import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Turbopack doesn't warn about a stray parent
  // lockfile ($HOME/package-lock.json) and resolves modules from this project.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
