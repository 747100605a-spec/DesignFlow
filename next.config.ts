import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'static.dezeen.com',
      },
      {
        protocol: 'https',
        hostname: 'www.yankodesign.com',
      },
      {
        protocol: 'https',
        hostname: 'designboom.com',
      },
      {
        protocol: 'https',
        hostname: '**.designboom.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.dribbble.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.behance.net',
      },
    ],
  },
};

export default nextConfig;
