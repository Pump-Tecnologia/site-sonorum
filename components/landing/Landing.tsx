import { Audiences } from './Audiences'
import { Faq } from './Faq'
import { Features } from './Features'
import { FinalCta } from './FinalCta'
import { Founder } from './Founder'
import { Hero } from './Hero'
import { Pricing } from './Pricing'

// Landing oficial (entra no ar quando SONORUM_LAUNCH_MODE=false).
export function Landing() {
  return (
    <>
      <Hero />
      <Features />
      <Audiences />
      <Founder />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  )
}
