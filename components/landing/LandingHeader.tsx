'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useId, useState } from 'react'

import { IconClose, IconMenu } from './icons'
import styles from './landing.module.css'
import { LOGIN_URL, REGISTER_URL } from './links'

const NAV = [
  { href: '/#recursos', label: 'Recursos' },
  { href: '/#para-quem', label: 'Para quem' },
  { href: '/#planos', label: 'Planos' },
  { href: '/#perguntas', label: 'Perguntas' },
  { href: '/blog', label: 'Blog' },
]

export function LandingHeader() {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  // Esc fecha o menu do celular; ao crescer a tela ele some sozinho pelo CSS.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={`${styles.headerBar} ${styles.glass}`}>
          <Link href="/" className={styles.brand} aria-label="Sonorum, página inicial" onClick={close}>
            <Image src="/brand/logo-vazado.png" alt="" width={30} height={30} priority />
            <span aria-hidden="true">Sonorum<span className={styles.brandDot}>.</span></span>
          </Link>

          <nav className={styles.nav} aria-label="Navegação principal">
            {NAV.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>

          <div className={styles.actions}>
            <a href={LOGIN_URL} className={styles.login}>Entrar</a>
            <a href={REGISTER_URL} className={`${styles.btn} ${styles.btnPrimary}`}>Criar conta grátis</a>
            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <IconClose size={22} /> : <IconMenu size={22} />}
            </button>
          </div>
        </div>

        <nav id={panelId} className={`${styles.menuPanel} ${styles.glass}`} data-open={open} aria-label="Menu">
          {NAV.map((item) => <Link key={item.href} href={item.href} onClick={close}>{item.label}</Link>)}
          <a href={LOGIN_URL} onClick={close}>Entrar</a>
          <a href={REGISTER_URL} className={`${styles.btn} ${styles.btnPrimary}`} onClick={close}>Criar conta grátis</a>
        </nav>
      </div>
    </header>
  )
}
