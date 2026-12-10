import type { MetadataRoute } from 'next'
import { launchMode } from '@/lib/launch'

import { SITE_URL } from '@/lib/site'

// Marketing é público e indexável. (O app, em app.sonorum.com.br, tem o robots
// próprio com Disallow / noindex.)
export default function robots(): MetadataRoute.Robots {
  if (launchMode) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
