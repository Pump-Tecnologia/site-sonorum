import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og'

export const alt = 'Sonorum: menos planilha, mais música'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    title: 'Menos planilha.',
    accent: 'Mais música.',
    footer: 'Gestão para escolas de música e professores',
  })
}
