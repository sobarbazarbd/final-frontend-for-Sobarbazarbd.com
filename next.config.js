/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,

  // Enable gzip/brotli compression for smaller bundles
  compress: true,

  // Optimize images served from the API domain
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.hetdcl.com",
        pathname: "/media/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
  },

  async rewrites() {
    return [
      {
        source: "/media/:path*",
        destination: "https://api.hetdcl.com/media/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
