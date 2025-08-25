import { IS_PROD } from '@/utils/constants'
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  if (!IS_PROD) return { rules: [] }
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/auth/',
          '/profile/',
          '/_next/',
          '/_vercel/',
          '/admin/',
          '/introduce/',
          '/withdraw/',
        ],
      },
    ],
    sitemap: 'https://tookscan.com/sitemap.xml',
    host: 'https://tookscan.com',
  }
}
