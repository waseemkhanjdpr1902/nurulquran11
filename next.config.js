/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "api.qurancdn.com" },
      { protocol: "https", hostname: "cdn.islamic.network" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
