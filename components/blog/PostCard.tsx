import Image from 'next/image'
import Link from 'next/link'

import type { PostMeta as Post } from '@/lib/blog'

import b from './blog.module.css'
import { PostMeta } from './PostMeta'

type HeadingLevel = 'h2' | 'h3'

// Cartão da listagem e do "Continue lendo": foto, título, resumo e metadados.
export function PostCard({ post, headingLevel = 'h3' }: { post: Post; headingLevel?: HeadingLevel }) {
  const Heading = headingLevel
  return (
    <Link href={`/blog/${post.slug}`} className={b.card}>
      <div className={b.media}>
        {post.coverImage ? (
          <Image src={post.coverImage} alt="" fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 380px" />
        ) : null}
      </div>
      <div className={b.cardBody}>
        <Heading className={b.cardTitle}>{post.title}</Heading>
        <p className={b.cardDesc}>{post.description}</p>
        <PostMeta date={post.date} readingTime={post.readingTime} category={post.category} />
      </div>
    </Link>
  )
}
