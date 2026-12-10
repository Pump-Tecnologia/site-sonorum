import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

// Imagem de compartilhamento (WhatsApp, LinkedIn, X, Facebook) no visual da
// landing: fundo branco com brilho de menta, pauta musical ao fundo, título em
// Figtree no verde da marca. Gerada no build, uma por página.

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/png'

const INK = '#25463c'
const GREEN = '#50826a'
const MINT = '#7cc99b'
const MINT_SOFT = '#dcefe1'

const ASSETS = join(process.cwd(), 'assets/fonts')
const LOGO = join(process.cwd(), 'public/brand/logo-vazado.png')

async function loadAssets() {
  const [regular, semibold, logo] = await Promise.all([
    readFile(join(ASSETS, 'Figtree-Regular.ttf')),
    readFile(join(ASSETS, 'Figtree-SemiBold.ttf')),
    readFile(LOGO),
  ])
  return { regular, semibold, logo: `data:image/png;base64,${logo.toString('base64')}` }
}

// Títulos longos descem de tamanho para caber em até quatro linhas.
function titleSize(title: string): number {
  if (title.length > 80) return 54
  if (title.length > 55) return 62
  return 72
}

interface OgCard {
  title: string
  /** Segunda parte do título, mais leve, como na landing. */
  accent?: string
  footer: string
}

export async function renderOgImage({ title, accent, footer }: OgCard): Promise<ImageResponse> {
  const { regular, semibold, logo } = await loadAssets()
  const size = titleSize(`${title} ${accent ?? ''}`)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#ffffff',
          backgroundImage: `radial-gradient(ellipse 60% 70% at 92% 30%, ${MINT_SOFT} 0%, rgba(255,255,255,0) 70%), radial-gradient(ellipse 45% 50% at 0% 100%, #f0f8f2 0%, rgba(255,255,255,0) 70%)`,
          fontFamily: 'Figtree',
          color: INK,
          position: 'relative',
        }}
      >
        {/* Pauta musical: cinco linhas finas no alto, ao lado da marca */}
        <div style={{ position: 'absolute', left: 560, right: 0, top: 84, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[0, 1, 2, 3, 4].map((line) => (
            <div
              key={line}
              style={{ height: 2, backgroundImage: `linear-gradient(90deg, rgba(124,201,155,0), rgba(124,201,155,0.45) 20%, rgba(124,201,155,0.45) 85%, rgba(124,201,155,0))` }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={52} height={52} alt="" />
          <div style={{ display: 'flex', fontSize: 36, fontWeight: 600, letterSpacing: '-0.04em' }}>
            Sonorum<span style={{ color: MINT }}>.</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 980 }}>
          <div style={{ display: 'flex', fontSize: size, fontWeight: 600, lineHeight: 1.04, letterSpacing: '-0.045em' }}>{title}</div>
          {accent ? (
            <div style={{ display: 'flex', fontSize: size, fontWeight: 400, lineHeight: 1.04, letterSpacing: '-0.045em', color: GREEN }}>
              {accent}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: GREEN }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: MINT }} />
          {footer}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Figtree', data: regular, style: 'normal', weight: 400 },
        { name: 'Figtree', data: semibold, style: 'normal', weight: 600 },
      ],
    },
  )
}
