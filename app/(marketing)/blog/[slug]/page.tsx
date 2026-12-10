import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { Children, isValidElement, type ComponentProps, type ReactNode } from 'react'

import { ArticleToc, ArticleTocMobile } from '@/components/blog/ArticleToc'
import b from '@/components/blog/blog.module.css'
import { PostCard } from '@/components/blog/PostCard'
import { PostMeta } from '@/components/blog/PostMeta'
import { ReadingProgress } from '@/components/blog/ReadingProgress'
import { FinalCta } from '@/components/landing/FinalCta'
import { IconArrowRight, IconChevronRight } from '@/components/landing/icons'
import landing from '@/components/landing/landing.module.css'
import { REGISTER_URL } from '@/components/landing/links'
import { JsonLd } from '@/components/seo/JsonLd'
import { extractHeadings, getAllPosts, getPostBySlug, getRelatedPosts, headingId } from '@/lib/blog'
import { blogPostingJsonLd, breadcrumbJsonLd, postMetadata } from '@/lib/seo'
import { appUrl } from '@/lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

// Só existem os artigos gerados no build; qualquer outro endereço dá 404.
export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  return post ? postMetadata(post) : {}
}

// Texto puro de um título do MDX (pode ter negrito ou link dentro).
function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return Children.toArray(node).map(textOf).join('')
}

const MDX_COMPONENTS = {
  // H2 com âncora: o sumário usa a mesma função para montar os links.
  h2: ({ children, ...props }: ComponentProps<'h2'>) => (
    <h2 id={headingId(textOf(children))} {...props}>{children}</h2>
  ),
  // Cadastro é no app; links internos seguem com o Link do Next; só sites de
  // fora abrem em outra aba. Âncora, e-mail e telefone ficam como estão.
  a: ({ href = '', children, ...props }: ComponentProps<'a'>) => {
    if (href.startsWith('/register')) return <a href={appUrl(href)} {...props}>{children}</a>
    if (href.startsWith('/') && !href.startsWith('//')) return <Link href={href} {...props}>{children}</Link>
    if (/^(https?:)?\/\//.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
    return <a href={href} {...props}>{children}</a>
  },
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const headings = extractHeadings(post.content)
  const related = getRelatedPosts(post)

  return (
    <>
      <JsonLd
        data={[
          blogPostingJsonLd(post),
          breadcrumbJsonLd([
            { name: 'Início', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <ReadingProgress targetId="artigo" />

      <article id="artigo">
        <header className={b.top}>
          <div className={landing.container}>
            <nav aria-label="Você está em">
              <ol className={b.crumbs}>
                <li><Link href="/">Início</Link><IconChevronRight size={14} /></li>
                <li><Link href="/blog">Blog</Link></li>
              </ol>
            </nav>

            <h1 className={b.postTitle}>{post.title}</h1>
            <p className={b.postLead}>{post.description}</p>

            <div className={b.byline}>
              <span className={b.author}>
                <span className={b.avatar}><Image src="/brand/logo-vazado.png" alt="" width={24} height={24} /></span>
                {post.author}
              </span>
              <PostMeta date={post.date} readingTime={post.readingTime} category={post.category} />
            </div>

            {post.coverImage ? (
              <div className={b.cover}>
                <Image src={post.coverImage} alt="" fill priority sizes="(max-width: 1260px) 100vw, 1180px" />
              </div>
            ) : null}
          </div>
        </header>

        <div className={b.body}>
          <div className={`${landing.container} ${b.bodyGrid}`}>
            <div>
              <ArticleTocMobile headings={headings} />
              <div className={b.prose}>
                <MDXRemote source={post.content} components={MDX_COMPONENTS} />
              </div>
            </div>

            <aside className={b.aside} aria-label="Sumário e cadastro">
              <ArticleToc headings={headings} />
              <div className={b.cta}>
                <p className={b.ctaTitle}>Organize sua escola no Sonorum</p>
                <p className={b.ctaText}>Agenda, alunos e mensalidades num lugar só. Comece grátis, sem cartão de crédito.</p>
                <a href={REGISTER_URL} className={`${landing.btn} ${landing.btnMint} ${b.ctaButton}`}>
                  Criar conta grátis <IconArrowRight size={18} />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className={b.related} aria-labelledby="continue-lendo">
          <div className={landing.container}>
            <h2 id="continue-lendo" className={b.gridHead}>Continue lendo</h2>
            <div className={b.grid}>
              {related.map((item) => <PostCard key={item.slug} post={item} />)}
            </div>
          </div>
        </section>
      ) : null}

      <FinalCta />
    </>
  )
}
