import type { Metadata } from 'next'

import { INSTAGRAM_URL } from '@/components/landing/links'
import type { PostMeta } from '@/lib/blog'
import { COMPANY } from '@/lib/company'
import { SITE_URL } from '@/lib/site'

// Tudo o que o Google e as redes sociais leem de cada página: título, descrição,
// endereço canônico, Open Graph e dados estruturados (JSON-LD).

export const SITE_NAME = 'Sonorum'
export const SITE_TITLE = 'Sonorum: gestão para escolas de música e professores'
export const SITE_DESCRIPTION =
  'Agenda, alunos, material da aula e mensalidades num lugar só, para escolas de música e para quem dá aula sozinho. Sem fidelidade e com 7 dias de garantia.'
export const BLOG_TITLE = 'Blog do Sonorum: gestão de escola de música'
export const BLOG_DESCRIPTION =
  'Guias práticos sobre agenda, mensalidade, inadimplência, retenção e captação de alunos para escolas de música e professores particulares.'
export const LOGO_PATH = '/brand/logo-fundo-branco.png'

export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

interface PageSeo {
  title: string
  description: string
  path: string
}

/** Título, descrição, canônico e Open Graph de uma página comum do site. */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, title, description, siteName: SITE_NAME, locale: 'pt_BR' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

/** Metadados do artigo: o Open Graph vira "article", com datas e seção. */
export function postMetadata(post: PostMeta): Metadata {
  const path = `/blog/${post.slug}`
  return {
    title: { absolute: post.seoTitle },
    description: post.description,
    alternates: { canonical: path },
    authors: [{ name: post.author }],
    openGraph: {
      type: 'article',
      url: path,
      title: post.title,
      description: post.description,
      siteName: SITE_NAME,
      locale: 'pt_BR',
      publishedTime: post.date,
      modifiedTime: post.updated,
      section: post.category,
      authors: [post.author],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description },
  }
}

// ── JSON-LD ──────────────────────────────────────────────────────────────────

const ORGANIZATION_ID = `${SITE_URL}/#organizacao`
const WEBSITE_ID = `${SITE_URL}/#site`

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    legalName: COMPANY.legalName,
    taxID: COMPANY.cnpj,
    url: absoluteUrl('/'),
    logo: absoluteUrl(LOGO_PATH),
    sameAs: [INSTAGRAM_URL],
  }
}

// O Google não segue @id de uma página para outra: cada página leva o editor completo.
function publisherJsonLd() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: absoluteUrl('/'),
    logo: { '@type': 'ImageObject', url: absoluteUrl(LOGO_PATH) },
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: absoluteUrl('/'),
    inLanguage: 'pt-BR',
    publisher: { '@id': ORGANIZATION_ID },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function blogJsonLd(posts: PostMeta[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': absoluteUrl('/blog#blog'),
    name: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    url: absoluteUrl('/blog'),
    inLanguage: 'pt-BR',
    publisher: publisherJsonLd(),
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.date,
      dateModified: post.updated,
    })),
  }
}

export function blogPostingJsonLd(post: PostMeta) {
  const url = absoluteUrl(`/blog/${post.slug}`)
  // A imagem do Open Graph tem endereço com hash gerado no build; aqui vai a capa.
  const images = post.coverImage ? [absoluteUrl(post.coverImage)] : undefined

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#artigo`,
    mainEntityOfPage: url,
    url,
    headline: post.title,
    description: post.description,
    image: images,
    datePublished: post.date,
    dateModified: post.updated,
    inLanguage: 'pt-BR',
    articleSection: post.category,
    wordCount: post.wordCount,
    author: { '@type': 'Organization', name: post.author, url: absoluteUrl('/') },
    publisher: publisherJsonLd(),
    isPartOf: { '@id': absoluteUrl('/blog#blog') },
  }
}

/** JSON pronto para <script type="application/ld+json">, sem brecha para "</script>". */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
