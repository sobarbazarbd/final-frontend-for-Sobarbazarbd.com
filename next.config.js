/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  reactStrictMode: false,

  // Enable gzip/brotli compression for smaller bundles
  compress: true,

  // Configure webpack to handle @ alias properly
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname, 'src');
    return config;
  },

  // Optimize images served from the API domain
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.hetdcl.com",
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
    return [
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
        destination: "https://api.hetdcl.com/media/:path*",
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

module.exports = nextConfig;
