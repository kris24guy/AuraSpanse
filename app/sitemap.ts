import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://auraspanse.onrender.com'

const ROUTES = [
  '/',
  '/aura-spectrum',
  '/aura-guide',
  '/auracle',
  '/reveal',
  '/origin',
  '/privacy',
  '/terms',
  '/disclaimer',
  '/cookies',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route === '/' ? '' : route}`,
    lastModified: now,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route === '/aura-spectrum' ? 0.9 : 0.5,
  }))
}
