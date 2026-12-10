'use client'

import Image from 'next/image'
import Link from 'next/link'
import { IconCalendar, IconUsers, IconWallet, IconChart } from '@/components/marketing/icons'
import { useEffect, useState } from 'react'
import styles from './launch.module.css'

export function LaunchPage({ launchAt }: { launchAt: string | null }) {
  const [remaining, setRemaining] = useState<number | null>(null)
  const [state, setState] = useState<'idle' | 'pending' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null)

  useEffect(() => {
    if (!launchAt) return
    const update = () => setRemaining(Math.max(0, Date.parse(launchAt) - Date.now()))
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [launchAt])

  async function subscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return
    const form = event.currentTarget
    const data = new FormData(form)
    setState('pending')
    setMessage('')
    try {
      const response = await fetch('/api/launch', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.get('email'), consent: data.get('consent') === 'on', website: data.get('website') }),
      })
      if (!response.ok) throw new Error('Não foi possível confirmar sua inscrição agora. Tente novamente em instantes.')
      setState('success')
      setMessage('Inscrição confirmada. Você receberá o aviso de lançamento.')
      form.reset()
    } catch (error) {
      setState('error')
      setMessage(error instanceof Error ? error.message : 'Tente novamente em instantes.')
    }
  }

  const total = remaining === null ? null : Math.floor(remaining / 1000)
  const units = [
    ['dias', total === null ? null : Math.floor(total / 86400)],
    ['horas', total === null ? null : Math.floor(total / 3600) % 24],
    ['minutos', total === null ? null : Math.floor(total / 60) % 60],
    ['segundos', total === null ? null : total % 60],
  ] as const

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.content}>
        <h1 className={styles.brand}>
          <Image src="/brand/logo-vazado.png" alt="" width={64} height={64} priority />
          <span>Sonorum<span className={styles.brandDot}>.</span></span>
        </h1>
        <p className={styles.tagline}>Sua escola. No seu ritmo.</p>
        <p className={styles.about}>Gestão para escolas de música e professores, com agenda de aulas, alunos e cobranças. Quem quiser pode enviar as próprias aulas ao Google Agenda.</p>
        <section className={styles.countdown} aria-label="Contagem regressiva para o lançamento">
          <div className={styles.clock} role="timer" aria-label={remaining === null ? 'Aguardando data de lançamento' : 'Tempo restante para o lançamento'}>
            {units.map(([label, value]) => <div key={label}><strong>{value === null ? '—' : String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}
          </div>
          {remaining === 0 && <p className={styles.arrived}>A contagem terminou. Acompanhe as novidades por e-mail.</p>}
        </section>
        <section className={styles.signup} aria-labelledby="signup-title">
          <h2 id="signup-title" className={styles.srOnly}>Inscrição para o lançamento</h2>
          <form onSubmit={subscribe}>
            <div className={styles.inputRow}>
              <label className={styles.srOnly} htmlFor="launch-email">Seu e-mail</label>
              <input id="launch-email" type="email" name="email" placeholder="Seu e-mail" autoComplete="email" maxLength={254} required disabled={state === 'pending' || state === 'success'} />
              <button type="submit" aria-label={state === 'pending' ? 'Enviando inscrição' : state === 'success' ? 'Inscrição confirmada' : 'Inscrever e-mail'} aria-busy={state === 'pending'} disabled={state === 'pending' || state === 'success'}>
                {state === 'pending' ? <span className={styles.spinner} aria-hidden="true" /> : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{state === 'success' ? <path d="m5 12 4 4L19 6" /> : <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>}</svg>}
              </button>
            </div>
            <div className={styles.honeypot} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <label className={styles.consent}><input type="checkbox" name="consent" required disabled={state === 'pending' || state === 'success'} />Aceito receber o aviso de lançamento por e-mail.</label>
            <p className={styles.feedback} role={state === 'error' ? 'alert' : 'status'}>{message}</p>
          </form>
        </section>
        </div>
        <div className={styles.photoStage}>
        <figure className={styles.mobilePhoto}>
          <Image src="/launch/professor-violao.jpeg" alt="Professor dando uma aula de violão" width={1024} height={1024} sizes="(max-width: 600px) 260px, 320px" />
        </figure>
        <ul className={styles.featureOrbit} aria-label="Recursos do Sonorum">
          {[
            { label: 'Agenda', icon: <IconCalendar />, position: styles.featureAgenda },
            { label: 'Alunos', icon: <IconUsers />, position: styles.featureStudents },
            { label: 'Financeiro', icon: <IconWallet />, position: styles.featureFinance },
            { label: 'Evolução', icon: <IconChart />, position: styles.featureProgress },
          ].map(({ label, icon, position }) => (
            <li key={label} className={position}>
              <button type="button" className={styles.featureBadge} aria-label={label} aria-expanded={expandedFeature === label}
                onClick={() => setExpandedFeature((current) => current === label ? null : label)}
                onMouseLeave={() => setExpandedFeature(null)} onBlur={() => setExpandedFeature(null)}>
                <span className={styles.featureIcon} aria-hidden="true">{icon}</span>
                <span className={styles.featureLabel} aria-hidden="true">{label}</span>
              </button>
            </li>
          ))}
        </ul>
        </div>
      </main>
      <footer className={styles.footer}>
        <a className={styles.instagram} href="https://www.instagram.com/sonorumapp/" target="_blank" rel="noopener noreferrer" aria-label="Instagram do Sonorum — @sonorumapp">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>
        </a>
        <nav className={styles.legal} aria-label="Informações legais">
          <Link href="/privacidade">Política de Privacidade</Link>
          <Link href="/termos">Termos de Serviço</Link>
        </nav>
        <span>© {new Date().getFullYear()} Sonorum</span>
      </footer>
    </div>
  )
}
