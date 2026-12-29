import Image from 'next/image'
import Link from 'next/link'

import f from './footer.module.css'
import { IconInstagram } from './icons'
import styles from './landing.module.css'
import { INSTAGRAM_URL } from './links'
import { COMPANY } from '@/lib/company'

// Rodapé de todas as páginas do site: duas linhas, sem colunas. Entrar e criar
// conta já estão no cabeçalho, que fica sempre à vista.
const NAV = [
  { href: '/#recursos', label: 'Recursos' },
  { href: '/#para-quem', label: 'Para quem' },
  { href: '/#planos', label: 'Planos' },
  { href: '/#perguntas', label: 'Perguntas' },
  { href: '/blog', label: 'Blog' },
]

const LEGAL = [
  { href: '/privacidade', label: 'Política de Privacidade' },
  { href: '/termos', label: 'Termos de Serviço' },
]

export function LandingFooter() {
  return (
    <footer className={f.footer}>
      <div className={`${styles.container} ${f.inner}`}>
        <div className={f.top}>
          <Link href="/" className={styles.brand} aria-label="Sonorum, página inicial">
            <Image src="/brand/logo-vazado.png" alt="" width={30} height={30} />
            <span aria-hidden="true">Sonorum<span className={styles.brandDot}>.</span></span>
          </Link>
          <nav aria-label="Rodapé">
            <ul className={f.nav}>
              {NAV.map((link) => (
                <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={f.bottom}>
          <p>© {new Date().getFullYear()} {COMPANY.legalName}, CNPJ {COMPANY.cnpj}</p>
          <ul className={f.legal}>
            {LEGAL.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
          <a className={f.social} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram do Sonorum">
            <IconInstagram size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}
