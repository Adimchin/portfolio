import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
    Cache Components is intentionally left off: this is a static
    portfolio page, so classic static rendering is all it needs.
  */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
