import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'

import { launchMode } from '@/lib/launch'
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'

import './globals.css'

const figtree = Figtree({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  robots: launchMode ? { index: false, follow: false } : undefined,
  // Endereço público oficial (com www): base do canônico e das imagens do Open Graph.
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'pt_BR', title: SITE_TITLE, description: SITE_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION },
  // O Next gera os <link rel="icon"> automaticamente a partir de
  // app/icon.png e app/apple-icon.png (convenção file-based).
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // suppressHydrationWarning no <body>: extensões de navegador (ColorZilla,
  // Grammarly, etc.) injetam atributos antes do React hidratar. Aplica só ao
  // elemento marcado — mismatches reais dentro da árvore continuam sendo reportados.
  return (
    <html lang="pt-BR" className={`${figtree.variable} h-full`}>
      <body className="min-h-full" suppressHydrationWarning>{children}</body>
    </html>
  )
}
