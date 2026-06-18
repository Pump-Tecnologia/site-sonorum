'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { IconArrow } from '@/components/marketing/icons'
import styles from '@/components/marketing/marketing.module.css'
import { appUrl } from '@/lib/site'

const LOGO = '/brand/logo-vazado.png'
const SCROLL_THRESHOLD = 24 // px

const NAV_LINKS = [
  { href: '#features', label: 'Recursos' },
  { href: '#pricing', label: 'Planos' },
  { href: '#contact', label: 'Contato' },
  { href: '/blog', label: 'Blog' },
]

function NavLink({ href, label, className, onClick }: {
  href: string; label: string; className: string; onClick?: () => void
}) {
  // Âncoras (#) usam <a> nativo; rotas internas usam <Link>.
  return href.startsWith('#')
    ? <a href={href} className={className} onClick={onClick}>{label}</a>
    : <Link href={href} className={className} onClick={onClick}>{label}</Link>
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fecha o menu com Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={styles.nav} data-scrolled={scrolled || undefined}>
      <div className={`${styles.container} ${styles.navInner}`}>
        <Link href="/" className={styles.brand} aria-label="Sonorum" onClick={closeMenu}>
          <Image src={LOGO} alt="" width={36} height={36} priority className={styles.brandMark} />
          <span className={styles.brandWord} aria-hidden={scrolled}>Sonorum</span>
        </Link>

        <nav className={styles.navLinks} aria-label="Navegação principal">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.href} href={l.href} label={l.label} className={styles.navLink} />
          ))}
        </nav>

        <div className={styles.navCta}>
          <Link href={appUrl('/login')} className={styles.navSignIn}>Entrar</Link>
          <Link href={appUrl('/register')} className={`${styles.btn} ${styles.btnPrimary} ${styles.navCtaCreate}`}>
            Criar conta
            <IconArrow />
          </Link>
        </div>

        <button
          type="button"
          className={styles.navHamburger}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className={styles.navMobile}>
          {NAV_LINKS.map((l) => (
            <NavLink key={l.href} href={l.href} label={l.label} className={styles.navMobileLink} onClick={closeMenu} />
          ))}
          <div className={styles.navMobileActions}>
            <Link href={appUrl('/login')} className={`${styles.btn} ${styles.btnOutline}`} onClick={closeMenu}>
              Entrar
            </Link>
            <Link href={appUrl('/register')} className={`${styles.btn} ${styles.btnPrimary}`} onClick={closeMenu}>
              Criar conta
              <IconArrow />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
