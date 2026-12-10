'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'

import { IconArrowRight } from '@/components/landing/icons'
import landing from '@/components/landing/landing.module.css'
import type { PostMeta as Post } from '@/lib/blog'

import b from './blog.module.css'
import { PostCard } from './PostCard'
import { PostMeta } from './PostMeta'

function FeaturedPost({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className={b.featured}>
      <div className={`${b.media} ${b.featuredMedia}`}>
        {post.coverImage ? (
          <Image src={post.coverImage} alt="" fill priority sizes="(max-width: 1023px) 100vw, 680px" />
        ) : null}
      </div>
      <div className={b.featuredBody}>
        <h2 className={b.featuredTitle}>{post.title}</h2>
        <p className={b.featuredDesc}>{post.description}</p>
        <PostMeta date={post.date} readingTime={post.readingTime} category={post.category} />
        <span className={b.readMore}>Ler o artigo <IconArrowRight size={18} /></span>
      </div>
    </Link>
  )
}

// Filtro por categoria e lista de artigos. O HTML já vem com todos os artigos
// do servidor; o filtro só esconde os de outras categorias.
export function BlogIndex({ posts }: { posts: Post[] }) {
  const [category, setCategory] = useState<string | null>(null)

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const post of posts) counts.set(post.category, (counts.get(post.category) ?? 0) + 1)
    return [...counts.entries()]
  }, [posts])

  const visible = category ? posts.filter((post) => post.category === category) : posts
  const [featured, ...rest] = visible

  return (
    <>
      <div className={`${b.filters} ${landing.glass}`} role="group" aria-label="Filtrar por categoria">
        <button type="button" className={b.pill} aria-pressed={category === null} onClick={() => setCategory(null)}>
          Todos <span className={b.pillCount}>{posts.length}</span>
        </button>
        {categories.map(([name, count]) => (
          <button
            key={name}
            type="button"
            className={b.pill}
            aria-pressed={category === name}
            onClick={() => setCategory((current) => (current === name ? null : name))}
          >
            {name} <span className={b.pillCount}>{count}</span>
          </button>
        ))}
      </div>

      <p className={landing.srOnly} aria-live="polite">
        {visible.length === 1 ? 'Mostrando 1 artigo' : `Mostrando ${visible.length} artigos`}
        {category ? ` de ${category}` : ''}
      </p>

      <section className={b.listing} aria-label="Artigos">
        {featured ? <FeaturedPost post={featured} /> : <p className={b.empty}>Nenhum artigo nessa categoria ainda.</p>}

        {rest.length > 0 ? (
          <>
            <h2 className={b.gridHead}>Mais artigos</h2>
            <div className={b.grid}>
              {rest.map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          </>
        ) : null}
      </section>
    </>
  )
}
