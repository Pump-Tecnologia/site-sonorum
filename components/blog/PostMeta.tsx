import { IconCalendar, IconClock } from '@/components/landing/icons'
import { formatDate } from '@/lib/blog-utils'

import b from './blog.module.css'

interface Props {
  date: string
  readingTime: number
  category?: string
}

// Data e tempo de leitura com ícone, sem separador entre eles. A categoria vem
// por último, nunca acima do título.
export function PostMeta({ date, readingTime, category }: Props) {
  return (
    <p className={b.meta}>
      {date ? (
        <span className={b.metaItem}>
          <IconCalendar size={15} />
          <time dateTime={date}>{formatDate(date)}</time>
        </span>
      ) : null}
      <span className={b.metaItem}>
        <IconClock size={15} />
        {readingTime} min de leitura
      </span>
      {category ? <span className={b.chip}>{category}</span> : null}
    </p>
  )
}
