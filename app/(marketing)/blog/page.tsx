import type { Metadata } from 'next'

import { BlogIndex } from '@/components/blog/BlogIndex'
import b from '@/components/blog/blog.module.css'
import { FinalCta } from '@/components/landing/FinalCta'
import landing from '@/components/landing/landing.module.css'
import { JsonLd } from '@/components/seo/JsonLd'
import { getAllPosts } from '@/lib/blog'
import { BLOG_DESCRIPTION, BLOG_TITLE, blogJsonLd, breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({ title: BLOG_TITLE, description: BLOG_DESCRIPTION, path: '/blog' })

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <>
      <JsonLd
        data={[
          blogJsonLd(posts),
          breadcrumbJsonLd([
            { name: 'Início', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ]}
      />

      <section className={b.top} aria-labelledby="blog-title">
        <div className={`${landing.staff} ${b.staff}`} aria-hidden="true"><span /><span /><span /><span /><span /></div>
        <div className={landing.container}>
          <h1 id="blog-title" className={b.title}>
            Gestão de escola de música, <span>na prática.</span>
          </h1>
          <p className={b.lead}>
            Artigos para quem dirige uma escola de música ou dá aula particular e quer organizar a agenda, receber a
            mensalidade em dia e manter os alunos por mais tempo.
          </p>
        </div>
      </section>

      <div className={landing.container}>
        <BlogIndex posts={posts} />
      </div>

      <FinalCta />
    </>
  )
}
