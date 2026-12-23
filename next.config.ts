import type { NextConfig } from "next";
import path from "node:path";
// turbopack.root: this app lives in website/ inside the tscc-ordering repo, which has its own
// package-lock.json; pin the root here so Next doesn't pick the repo root.
// Old site paths still linked from Google and listing sites (the old site's menu pages) go to /menu.
const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(__dirname) },
  async redirects() {
    return ["/onlineorder", "/food-menu", "/food-menu1"].map((source) => ({ source, destination: "/menu", permanent: true }));
  },
};
export default nextConfig;
