import type { MetadataRoute } from 'next'
import { launchMode } from '@/lib/launch'

import { getAllPosts } from '@/lib/blog'
import { absoluteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  if (launchMode) return []
  const posts = getAllPosts()
  const lastPost = posts.reduce((latest, post) => (post.updated > latest ? post.updated : latest), '')

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/blog'), lastModified: lastPost || undefined, changeFrequency: 'weekly', priority: 0.8 },
    { url: absoluteUrl('/privacidade'), changeFrequency: 'yearly', priority: 0.3 },
    { url: absoluteUrl('/termos'), changeFrequency: 'yearly', priority: 0.3 },
  ]

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.updated || undefined,
    changeFrequency: 'monthly',
    priority: 0.7,
    images: post.coverImage ? [absoluteUrl(post.coverImage)] : undefined,
  }))

  return [...staticRoutes, ...postRoutes]
}
