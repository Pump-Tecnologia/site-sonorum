'use client'

import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react'

import f from './features.module.css'
import styles from './landing.module.css'
import { AgendaVignette, ChargesVignette, LessonVignette, LibraryVignette } from './Vignettes'

type Chapter = { key: string; text: string; Visual: ComponentType; dark?: boolean }

// Rolagem presa: a seção fica parada na tela e a rolagem passa pelas quatro
// cenas. Cada cena é um cartão com a frase e a tela juntas, empilhados como um
// baralho: as próximas aparecem pela borda atrás do atual, o que mostra que
// ainda tem mais coisa antes de a página seguir. A frase só descreve o que a
// tela mostra; o título da seção é o único texto com cara de título.
const CHAPTERS: Chapter[] = [
  {
    key: 'agenda',
    text: 'Professores, salas e alunos no mesmo calendário. Para remarcar, é só arrastar a aula para outro horário.',
    Visual: AgendaVignette,
  },
  {
    key: 'aula',
    text: 'Planeje antes, marque a presença durante e avalie no fim. Na próxima, você sabe onde o aluno parou.',
    Visual: LessonVignette,
  },
  {
    key: 'material',
    text: 'Cada instrumento tem uma biblioteca, com o seu material e o que já vem pronto no Sonorum.',
    Visual: LibraryVignette,
  },
  {
    key: 'mensalidade',
    text: 'Nos planos pagos, o Sonorum gera as cobranças do mês e avisa o aluno por você. Você só confere quem pagou.',
    Visual: ChargesVignette,
    dark: true,
  },
]

export function Features() {
  const pinRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // A rolagem dentro da faixa presa decide a cena ativa.
  useEffect(() => {
    const pin = pinRef.current
    if (!pin) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = pin.getBoundingClientRect()
      const range = rect.height - window.innerHeight
      const progress = range > 0 ? Math.min(Math.max(-rect.top / range, 0), 1) : 0
      setActive(Math.min(CHAPTERS.length - 1, Math.floor(progress * CHAPTERS.length)))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }

    // Só escuta a rolagem enquanto a seção está na tela.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        update()
      } else {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    })
    observer.observe(pin)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Cada tela encolhe o quanto precisar para caber no espaço que sobra no
  // cartão (no celular, embaixo da frase, a altura varia muito).
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const visuals = stage.querySelectorAll<HTMLElement>('[data-visual]')
    const observer = new ResizeObserver(() => {
      visuals.forEach((visual) => {
        const content = visual.firstElementChild as HTMLElement | null
        if (!content) return
        content.style.scale = String(Math.min(1, visual.clientHeight / content.offsetHeight))
      })
    })
    visuals.forEach((visual) => observer.observe(visual))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="recursos" className={styles.section} aria-labelledby="recursos-title">
      <div className={styles.container}>
        <div ref={pinRef} className={f.pin} style={{ '--chapters': CHAPTERS.length } as CSSProperties}>
          <div className={f.sticky}>
            {/* O título fica preso junto: é a âncora da seção enquanto as cenas passam. */}
            <h2 id="recursos-title" className={`${styles.h2} ${f.title}`}>
              A aula dura 50 minutos. <span>A semana, não.</span>
            </h2>

            {/* Leitores de tela recebem as quatro frases de uma vez; as dos cartões trocam com a rolagem. */}
            <ul className={styles.srOnly}>
              {CHAPTERS.map(({ key, text }) => <li key={key}>{text}</li>)}
            </ul>

            <div ref={stageRef} className={f.stage} aria-hidden="true">
              {CHAPTERS.map(({ key, text, Visual, dark }, index) => (
                <div
                  key={key}
                  className={f.scene}
                  data-scene={key}
                  data-dark={dark}
                  data-offset={Math.max(-1, Math.min(index - active, 3))}
                >
                  <p className={f.phrase}>{text}</p>
                  <div className={f.visual} data-visual>
                    <Visual />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
