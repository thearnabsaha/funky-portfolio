import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `npm run build` writes /out, deployable to any static host or Vercel.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactCompiler: true,
  // no Next.js badge in the corner while looking at the site locally (it never ships)
  devIndicators: false,
  // the stylesheet is small: inlined, the first paint needs no second round trip (about 1s on slow phone networks)
  experimental: { inlineCss: true },
};

export default nextConfig;
