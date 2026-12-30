'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import c from './finalCta.module.css'
import { IconArrowRight } from './icons'
import styles from './landing.module.css'

// Chamada final: uma faixa de menta de ponta a ponta. As duas frases do título
// chegam de lados opostos e se encontram quando a faixa entra na tela. O botão
// fica na margem esquerda, embaixo do título.
//
// A entrada acontece uma vez só, e não presa à rolagem: assim, quando a página
// muda de altura acima da faixa (uma pergunta que abre, por exemplo), as frases
// não saem do lugar.
type Stage = 'idle' | 'waiting' | 'in'

export function FinalCta() {
  const bandRef = useRef<HTMLElement>(null)
  const [stage, setStage] = useState<Stage>('idle')

  useEffect(() => {
    const band = bandRef.current
    if (!band) return
    // Quem já chega com a faixa na tela (recarregou no fim da página) vê tudo no lugar.
    if (band.getBoundingClientRect().top < window.innerHeight) return
    setStage('waiting')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setStage('in')
        observer.disconnect()
      },
      { threshold: 0.3 },
    )
    observer.observe(band)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={bandRef} className={c.band} data-stage={stage} aria-labelledby="cta-title">
      <div className={`${styles.container} ${c.inner}`}>
        <h2 id="cta-title" className={c.title}>
          <span className={c.first}>Sua escola.</span>{' '}
          <span className={c.second}>No seu ritmo.</span>
        </h2>
        <div className={c.action}>
          <Link href="/#planos" className={`${styles.btn} ${styles.btnPrimary} ${c.button}`}>
            Ver os planos <IconArrowRight size={18} />
          </Link>
          <p className={c.note}>Sem fidelidade e com 7 dias de garantia.</p>
        </div>
      </div>
    </section>
  )
}
