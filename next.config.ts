import type { NextConfig } from "next";
import createMDX from "@next/mdx";
/** @type {import('next').NextConfig} */

const withMDX = createMDX({
  // Add markdown plugins here, as desired
  // extension: /\.mdx?$/,

  extension: /\.(md|mdx)$/,
});

const nextConfig: NextConfig = {
  /* config options here */
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],

  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

//export default nextConfig;

// Merge MDX config with Next.js config
export default withMDX(nextConfig);
