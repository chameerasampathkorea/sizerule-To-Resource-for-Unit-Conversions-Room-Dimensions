import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Required because the app now has one root layout per locale
  // ((en), es, pt, de) so each page can declare the correct <html lang>.
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
