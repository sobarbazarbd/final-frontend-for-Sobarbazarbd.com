/** @type {import('next').NextConfig} */
const path = require('path');
const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');
// A Vercel deployment must never proxy media to its own localhost instance.
const apiOrigin = process.env.NODE_ENV === 'production'
  ? 'https://api.hetdcl.com'
  : (process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000');

const nextConfig = {
  reactStrictMode: false,
  turbopack: { root: __dirname },

  // Enable gzip/brotli compression for smaller bundles
  compress: true,

  // Configure webpack to handle @ alias properly
  webpack: (config, { dev }) => {
    config.resolve.alias['@'] = path.resolve(__dirname, 'src');
    // Avoid restoring stale module factories during local hot reloads.
    if (dev) config.cache = false;
    return config;
  },

  // Optimize images served from the API domain
  images: {
    remotePatterns: [
      // Live backend (temporarily disabled for local testing):
      { protocol: "https", hostname: "api.hetdcl.com", pathname: "/media/**" },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/media/**",
      },
      {
        protocol: "https",
        hostname: "backend.droploo.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "sobarbazarbd.com",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
  },

  // Add custom headers for better caching
  async headers() {
    // Development chunks change on every edit and must never be cached.
    if (process.env.NODE_ENV === "development") return [
      { source: "/:path*", headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }] },
      {
        source: "/:privatePath(dashboard|account|cart|checkout|login|signup|forgot-password|reset-password|order-success|order-failed|wishlist)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
    return [
      {
        source: "/:privatePath(dashboard|account|cart|checkout|login|signup|forgot-password|reset-password|order-success|order-failed|wishlist)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/image/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/media/:path*",
        destination: `${apiOrigin}/media/:path*`,
      },
    ];
  },

  // SEO: 301 permanent redirect from non-www → www (canonical host)
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "sobarbazarbd.com",
          },
        ],
        destination: "https://www.sobarbazarbd.com/:path*",
        permanent: true,
      },
    ];
  },
};

module.exports = (phase) => ({
  ...nextConfig,
  // A production build must never replace the active dev server's chunks.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-turbo' : '.next',
});
