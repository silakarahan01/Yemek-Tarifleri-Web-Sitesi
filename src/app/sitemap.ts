import type { MetadataRoute } from 'next'
import { STATIC_RECIPES } from '@/data/recipes'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${siteUrl}/mukaddime`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${siteUrl}/recipes`, changeFrequency: 'weekly', priority: 0.9 },
  ]

  const recipeRoutes: MetadataRoute.Sitemap = STATIC_RECIPES.map((r) => ({
    url: `${siteUrl}/recipes/${r.id}`,
    lastModified: new Date(r.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...recipeRoutes]
}
