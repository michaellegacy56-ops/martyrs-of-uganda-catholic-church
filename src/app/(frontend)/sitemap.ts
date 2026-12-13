
import type { MetadataRoute } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const publicPages = [
  {
    path: '',
    priority: 1,
    changeFrequency: 'weekly' as const,
  },
  {
    path: '/about',
    priority: 0.9,
    changeFrequency: 'monthly' as const,
  },
  {
    path: '/liturgies',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    path: '/ministries',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  },
  {
    path: '/sacraments',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  },
  {
    path: '/gallery',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    path: '/events',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    path: '/calendar',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    path: '/prayer',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  },
  {
    path: '/updates',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    path: '/contact',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  },
  {
    path: '/donate',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map((page) => ({
    url: `${siteUrl}${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))
}
