import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  allowedDevOrigins: ['*.replit.dev', '*.kirk.replit.dev'],
  devIndicators: false,
  images: {
    unoptimized: false,
  },
}

export default nextConfig
