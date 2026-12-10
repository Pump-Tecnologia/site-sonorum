import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og'

export const alt = 'Blog do Sonorum: gestão de escola de música na prática'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    title: 'Gestão de escola de música,',
    accent: 'na prática.',
    footer: 'sonorum.com.br/blog',
  })
}
