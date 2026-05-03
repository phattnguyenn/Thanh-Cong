import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  allowedDevOrigins: ['*.replit.dev', '*.kirk.replit.dev'],
  devIndicators: false,
  images: {
    unoptimized: false,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'trungtamthanhcong.vn',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'trungtamthanhcong.vn',
        pathname: '/assets/**',
      },
    ],
  },
}

export default nextConfig
