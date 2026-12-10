import { notFound } from 'next/navigation'

import { getAllPosts, getPostBySlug } from '@/lib/blog'
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og'

export const alt = 'Artigo do blog do Sonorum'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  return renderOgImage({
    title: post.title,
    footer: `Leitura de ${post.readingTime} min no blog do Sonorum`,
  })
}
