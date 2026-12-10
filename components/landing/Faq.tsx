'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'

import faq from './faq.module.css'
import { IconArrowRight, IconPlus } from './icons'
import styles from './landing.module.css'
import { contactUrl } from './links'

// Respostas conferidas com o que o app faz hoje (dezembro de 2026). Quem dá aula
// sozinho e a troca de plano já aparecem nos planos, logo acima. Cada resposta
// começa pelo que a pessoa quer saber, em poucas palavras, e depois explica.
const QUESTIONS = [
  {
    q: 'Preciso instalar alguma coisa?',
    verdict: 'Não.',
    detail: 'O Sonorum funciona no navegador do computador, do tablet e do celular. É só entrar com seu e-mail e senha.',
  },
  {
    q: 'Como o aluno paga a mensalidade?',
    verdict: 'Pelo Pix da escola.',
    detail:
      'Cada cobrança tem uma página com o código Pix. O aluno paga no banco dele e o dinheiro cai direto na conta da escola. Você marca como pago e o painel atualiza na hora.',
  },
  {
    q: 'Meus alunos estão numa planilha. Dá para trazer?',
    verdict: 'Dá.',
    detail: 'Copie da planilha e cole no Sonorum, uma pessoa por linha. Cada aluno recebe um link para criar a própria senha.',
  },
  {
    q: 'O aluno também usa o Sonorum?',
    verdict: 'Usa.',
    detail: 'Cada aluno tem o próprio acesso, com as próximas aulas, os materiais, as mensalidades e o progresso dele.',
  },
]

// No computador as perguntas ficam à esquerda e a resposta aberta à direita, então
// sempre há uma aberta. No celular é uma lista que abre e fecha no lugar.
const WIDE = '(min-width: 960px)'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  // Se a tela crescer com tudo fechado, a coluna da resposta não fica vazia.
  useEffect(() => {
    const media = window.matchMedia(WIDE)
    const onChange = () => {
      if (media.matches) setOpen((current) => current ?? 0)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  // No celular, abrir uma pergunta fecha a que estava aberta. Se a fechada fica
  // acima, a pergunta tocada subiria na tela; a rolagem compensa antes de pintar,
  // e a pergunta fica embaixo do dedo.
  const anchor = useRef<{ button: HTMLButtonElement; top: number } | null>(null)

  useLayoutEffect(() => {
    const pinned = anchor.current
    if (!pinned) return
    anchor.current = null
    const shift = pinned.button.getBoundingClientRect().top - pinned.top
    if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: 'instant' })
  }, [open])

  function choose(index: number, button: HTMLButtonElement) {
    const canClose = !window.matchMedia(WIDE).matches
    anchor.current = { button, top: button.getBoundingClientRect().top }
    setOpen((current) => (current === index && canClose ? null : index))
  }

  return (
    <section id="perguntas" className={styles.section} aria-labelledby="perguntas-title">
      <div className={`${styles.container} ${faq.faq}`}>
        <h2 id="perguntas-title" className={`${styles.h2} ${styles.reveal} ${faq.title}`}>
          Ficou alguma <span>dúvida?</span>
        </h2>

        {QUESTIONS.map((item, index) => {
          const isOpen = open === index
          const buttonId = `${baseId}-q${index}`
          const answerId = `${baseId}-a${index}`
          return (
            <div key={item.q} className={faq.item}>
              <h3 className={faq.question}>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={(event) => choose(index, event.currentTarget)}
                >
                  {item.q}
                  <IconPlus size={20} />
                </button>
              </h3>
              <div id={answerId} role="region" aria-labelledby={buttonId} className={faq.answer} hidden={!isOpen}>
                <p className={faq.verdict}><span>{item.verdict}</span></p>
                <p className={faq.detail}>{item.detail}</p>
              </div>
            </div>
          )
        })}

        <a
          href={contactUrl('Olá! Tenho uma dúvida sobre o Sonorum.')}
          target="_blank"
          rel="noopener noreferrer"
          className={faq.more}
        >
          Mandar outra pergunta <IconArrowRight size={16} />
        </a>
      </div>
    </section>
  )
}
