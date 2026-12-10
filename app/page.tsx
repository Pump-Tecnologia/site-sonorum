import type { Metadata } from 'next'
import { LaunchPage } from '@/components/launch/LaunchPage'
import OfficialLanding from '@/components/marketing/OfficialLanding'
import MarketingLayout from './(marketing)/layout'
import { JsonLd } from '@/components/seo/JsonLd'
import { launchDate, launchMode } from '@/lib/launch'
import { SITE_DESCRIPTION, SITE_TITLE, organizationJsonLd, pageMetadata, websiteJsonLd } from '@/lib/seo'

export const dynamic = 'force-dynamic'
// Depois do lançamento: título, descrição, canônico e Open Graph da marca.
export const metadata: Metadata = launchMode
  ? {
      title: 'Sonorum — Lançamento em 10 de dezembro',
      description: 'Sonorum é gestão para escolas de música e professores, com agenda, alunos e cobranças. Lançamento em 10 de dezembro de 2026.',
    }
  : pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: '/' })
export default function Home() {
  if (!launchMode) {
    return (
      <MarketingLayout>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <OfficialLanding />
      </MarketingLayout>
    )
  }
  return <LaunchPage launchAt={launchDate()} />
}
