/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,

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
