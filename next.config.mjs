import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: projectRoot,
  // public/ holds ~450MB of case media served statically by Vercel;
  // tracing it into serverless functions makes builds time out (45min).
  outputFileTracingExcludes: {
    "*": ["./public/**/*"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      {
        source: "/portfolio/south-florida-home-magazine",
        destination: "/portfolio/resource-living",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/nueva/index.html" },
      { source: "/nueva", destination: "/nueva/index.html" },
        {
          source: "/projects/south-florida-home-magazine/:path*",
          destination: "/projects/resource-living/:path*",
        },
      ],
    };
  },
};

export default nextConfig;
