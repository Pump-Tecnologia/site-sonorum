import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export { formatDate } from '@/lib/blog-utils'

const POSTS_DIR = path.join(process.cwd(), 'content/blog')
const WORDS_PER_MINUTE = 200
const RELATED_LIMIT = 3

export interface PostMeta {
  slug: string
  title: string
  /** Título curto para a aba e o Google. Sem ele, vale o `title`. */
  seoTitle: string
  description: string
  date: string          // ISO: "2026-06-17"
  /** Última revisão relevante do texto. Sem ela, vale a `date`. */
  updated: string
  author: string
  category: string
  readingTime: number   // minutos (estimado)
  wordCount: number
  coverImage?: string
  /** Slugs escolhidos à mão para "Continue lendo". */
  related: string[]
}

export interface Post extends PostMeta {
  content: string
}

export interface Heading {
  id: string
  text: string
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length
}

function asString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

function asStringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

// gray-matter devolve datas sem aspas como Date; normaliza para "AAAA-MM-DD".
function asIsoDate(value: unknown, fallback: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10)
  return asString(value, fallback)
}

function parsePost(slug: string, raw: string): Post {
  const { data, content } = matter(raw)
  const title = asString(data.title, slug)
  const date = asIsoDate(data.date, '')
  const wordCount = countWords(content)

  return {
    slug,
    title,
    seoTitle: asString(data.seoTitle, title),
    description: asString(data.description, ''),
    date,
    updated: asIsoDate(data.updated, date),
    author: asString(data.author, 'Equipe Sonorum'),
    category: asString(data.category, 'Gestão'),
    readingTime: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
    wordCount,
    coverImage: typeof data.coverImage === 'string' ? data.coverImage : undefined,
    related: asStringList(data.related),
    content,
  }
}

function toMeta(post: Post): PostMeta {
  const meta: PostMeta & { content?: string } = { ...post }
  delete meta.content
  return meta
}

function readPost(slug: string): Post | null {
  // O slug vem da URL: só letras minúsculas, números e hífen chegam ao disco.
  if (!/^[a-z0-9-]+$/.test(slug)) return null
  const fullPath = path.join(POSTS_DIR, `${slug}.mdx`)
  if (!fs.existsSync(fullPath)) return null
  return parsePost(slug, fs.readFileSync(fullPath, 'utf8'))
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return []

  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => readPost(file.replace(/\.mdx$/, '')))
    .filter((post): post is Post => post !== null)
    .map(toMeta)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPostBySlug(slug: string): Post | null {
  return readPost(slug)
}

/**
 * "Continue lendo": primeiro os escolhidos no frontmatter, depois os da mesma
 * categoria, depois os mais recentes. Nunca repete o próprio artigo.
 */
export function getRelatedPosts(post: PostMeta, limit = RELATED_LIMIT): PostMeta[] {
  const others = getAllPosts().filter((p) => p.slug !== post.slug)
  const picked = post.related
    .map((slug) => others.find((p) => p.slug === slug))
    .filter((p): p is PostMeta => Boolean(p))
  const sameCategory = others.filter((p) => p.category === post.category)
  const ordered = [...picked, ...sameCategory, ...others]
  return ordered.filter((p, index) => ordered.findIndex((q) => q.slug === p.slug) === index).slice(0, limit)
}

/**
 * Âncora de um título: sem acento, minúsculas e hífens. A mesma função gera o
 * id do H2 no artigo e o link do sumário, então os dois sempre batem.
 */
export function headingId(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

// Tira a marcação de markdown do texto do título (negrito, código, links).
function plainHeading(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim()
}

export function extractHeadings(content: string): Heading[] {
  return [...content.matchAll(/^## (.+)$/gm)].map((match) => {
    const text = plainHeading(match[1])
    return { id: headingId(text), text }
  })
}
