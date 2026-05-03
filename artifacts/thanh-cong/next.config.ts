import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  allowedDevOrigins: ['*.replit.dev', '*.kirk.replit.dev'],
  images: {
    unoptimized: false,
  },
}

export default nextConfig
