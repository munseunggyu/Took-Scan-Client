import bundleAnalyzer from '@next/bundle-analyzer'

import type { NextConfig } from 'next'
import path from 'path'

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
  openAnalyzer: true,
})

const nextConfig: NextConfig = {
  images: {
    domains: ['ibb.co'],
    formats: ['image/webp'],
  },

  webpack: (config) => {
    config.cache = {
      type: 'filesystem',
      cacheDirectory: path.resolve(__dirname, '.webpack-cache'),
    }
    return config
  },

  experimental: {
    serverActions: {
      bodySizeLimit: '512mb',
    },
  },
}

export default withBundleAnalyzer(nextConfig)
