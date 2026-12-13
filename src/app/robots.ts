
import type { MetadataRoute } from 'next'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/account'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
