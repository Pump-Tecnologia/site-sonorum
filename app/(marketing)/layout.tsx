import { notFound } from 'next/navigation'

import { LandingFooter } from '@/components/landing/LandingFooter'
import { LandingHeader } from '@/components/landing/LandingHeader'
import landing from '@/components/landing/landing.module.css'
import styles from '@/components/marketing/marketing.module.css'
import { launchMode } from '@/lib/launch'

// Cabeçalho e rodapé da landing nova valem também para o blog. O módulo antigo
// (marketing.module.css) continua no invólucro porque o blog usa os tokens dele.
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  if (launchMode) notFound()
  return (
    <div className={`${styles.page} ${landing.shell}`}>
      <LandingHeader />
      <main>{children}</main>
      <LandingFooter />
    </div>
  )
}
