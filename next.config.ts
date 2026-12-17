import type { NextConfig } from "next";
import { LEGACY_REDIRECTS } from "./src/config/legacyRedirects";

const cfDomain = (process.env.CLOUDFRONT_DOMAIN || process.env.NEXT_PUBLIC_CLOUDFRONT_URL || '')
  .replace(/^https?:\/\//, '')
  .split('/')[0]
  .trim();

const remotePatterns: Array<{
  protocol: 'http' | 'https';
  hostname: string;
  port?: string;
  pathname?: string;
}> = [
  {
    protocol: 'https',
    hostname: '*.cloudfront.net',
  },
  {
    protocol: 'https',
    hostname: 'www.pajasaapartments.com',
  },
  {
    protocol: 'https',
    hostname: 'pajasaapartments.com',
  },
  {
    protocol: 'https',
    hostname: 'images.unsplash.com',
  },
  {
    protocol: 'http',
    hostname: 'localhost',
    port: '8000',
    pathname: '/uploads/**',
  },
  {
    protocol: 'http',
    hostname: '127.0.0.1',
    port: '8000',
    pathname: '/uploads/**',
  },
  {
    protocol: 'http',
    hostname: 'localhost',
    port: '8001',
    pathname: '/uploads/**',
  },
  {
    protocol: 'http',
    hostname: '127.0.0.1',
    port: '8001',
    pathname: '/uploads/**',
  },
];

if (cfDomain && !remotePatterns.some((p) => p.hostname === cfDomain)) {
  remotePatterns.push({
    protocol: 'https',
    hostname: cfDomain,
  });
}

const nextConfig: NextConfig = {
  // Original WordPress permalinks end with a slash (e.g. /in/mumbai/)
  trailingSlash: true,
  // Original WordPress URLs without a page here go to their closest match (see the file)
  async redirects() {
    return LEGACY_REDIRECTS;
  },
  images: {
    unoptimized: false,
    deviceSizes: [640, 828, 1080, 1600],
    imageSizes: [384],
    remotePatterns,
  },
};

export default nextConfig;
