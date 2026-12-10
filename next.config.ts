import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  // Mistyped investor URLs go to the investor pages (/investor is the former home page). `statusCode: 301` is used
  // instead of `permanent: true`, which would send 308.
  async redirects() {
    return [
      { source: '/en/investor', destination: '/en/investors/', statusCode: 301 },
      { source: '/investors', destination: '/investor/', statusCode: 301 },
    ];
  },
  // Serve the standalone static app page (public/app/index.html) at the clean /app URL.
  // beforeFiles runs before the App Router, so /app and /app/ don't fall through to the 404.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/app', destination: '/app/index.html' },
        { source: '/app/', destination: '/app/index.html' },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
