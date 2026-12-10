import { IconChevronDown } from '@/components/landing/icons'
import type { Heading } from '@/lib/blog'

import b from './blog.module.css'

function TocLinks({ headings }: { headings: Heading[] }) {
  return (
    <ol className={b.tocList}>
      {headings.map((heading) => (
        <li key={heading.id}>
          <a href={`#${heading.id}`}>{heading.text}</a>
        </li>
      ))}
    </ol>
  )
}

// Sumário fixo na lateral (computador).
export function ArticleToc({ headings }: { headings: Heading[] }) {
  if (headings.length === 0) return null
  return (
    <nav className={b.toc} aria-labelledby="sumario-lateral">
      <p id="sumario-lateral" className={b.tocTitle}>Neste artigo</p>
      <TocLinks headings={headings} />
    </nav>
  )
}

// Sumário recolhido antes do texto (celular e tablet).
export function ArticleTocMobile({ headings }: { headings: Heading[] }) {
  if (headings.length === 0) return null
  return (
    <details className={b.tocMobile}>
      <summary>
        Neste artigo
        <IconChevronDown size={20} />
      </summary>
      <nav aria-label="Neste artigo">
        <TocLinks headings={headings} />
      </nav>
    </details>
  )
}
