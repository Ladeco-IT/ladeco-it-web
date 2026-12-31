import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The English pages used to live at ?lang=en.
  async redirects() {
    return ["", "/about", "/contact", "/pc-builder", "/pricing", "/privacy"].map((path) => ({
      source: path || "/",
      has: [{ type: "query" as const, key: "lang", value: "en" }],
      destination: `/en${path}`,
      permanent: true,
    }));
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
