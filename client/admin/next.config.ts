import bundleAnalyzer from '@next/bundle-analyzer'

import type { NextConfig } from 'next'
import path from 'path'

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
  openAnalyzer: true,
})
const apiUrl = process.env.NEXT_PUBLIC_API_URL

const isLocal = process.env.NEXT_PUBLIC_IS_LOCAL === 'true'

const apiFullUrl = isLocal ? apiUrl + '/v1' : apiUrl + '/api/v1'

const nextConfig: NextConfig = {
  images: {
    domains: ['ibb.co'],
    formats: ['image/webp'],
  },
  async rewrites() {
    return [
      {
        source: isLocal ? '/v1/:path*' : '/api/v1/:path*',
        destination: `${apiFullUrl}/:path*`,
      },
    ]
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
