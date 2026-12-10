'use client'

import { useId, useRef, useState } from 'react'

import { IconArrowRight, IconCheck } from './icons'
import styles from './landing.module.css'
import { contactUrl, PAID_PLANS_ENABLED, REGISTER_URL, subscribeUrl } from './links'
import p from './pricing.module.css'

type Plan = {
  name: string
  price: string
  cents?: string
  cta: string
  href: string
  features: string[]
  featured?: boolean
}

// Preços e recursos iguais aos do app (lib/constants/plans.ts no sonorum-app).
const SCHOOL: Plan[] = [
  {
    name: 'Essencial', price: '0',
    cta: 'Começar grátis', href: REGISTER_URL,
    features: ['Até 5 alunos', 'Agenda e portal do aluno', 'Biblioteca de materiais'],
  },
  {
    name: 'Profissional', price: '99',
    cta: 'Assinar o Profissional', href: subscribeUrl('professional'), featured: true,
    features: [
      'Tudo do Essencial',
      'Alunos e professores sem limite',
      'Mensalidades e cobranças',
      'Relatório da aula enviado ao aluno',
    ],
  },
  {
    name: 'Premium', price: '199',
    cta: 'Assinar o Premium', href: subscribeUrl('premium'),
    features: ['Tudo do Profissional', 'Logo e nome da escola no app', 'Suporte prioritário', 'Onboarding dedicado'],
  },
]

const SOLO: Plan[] = [
  {
    name: 'Solo Essencial', price: '0',
    cta: 'Começar grátis', href: subscribeUrl('solo_free'),
    features: ['Até 5 alunos', 'Agenda e portal do aluno', 'Biblioteca de materiais'],
  },
  {
    name: 'Solo', price: '49', cents: ',90',
    cta: 'Assinar o Solo', href: subscribeUrl('solo'),
    features: ['Alunos sem limite', 'Agenda e portal do aluno', 'Mensalidades e cobranças', 'Biblioteca de materiais'],
  },
  {
    name: 'Solo Pro', price: '99', cents: ',90',
    cta: 'Assinar o Solo Pro', href: subscribeUrl('solo_pro'), featured: true,
    features: ['Tudo do Solo', 'Relatório da aula enviado ao aluno'],
  },
]

const TABS = [
  { key: 'school', label: 'Tenho uma escola', plans: SCHOOL },
  { key: 'solo', label: 'Dou aula sozinho', plans: SOLO },
] as const

// Uma linha por plano, como uma lista de preços: o nome e o preço à esquerda,
// o que vem no plano no meio e o botão à direita. Os preços ficam um embaixo do
// outro, então dá para comparar só correndo o olho pela coluna.
function PlanRow({ plan }: { plan: Plan }) {
  const isClosed = !PAID_PLANS_ENABLED && plan.price !== '0'

  return (
    <article className={`${p.row} ${plan.featured ? p.featured : ''}`}>
      <div className={p.id}>
        <h3 className={p.name}>{plan.name}</h3>
        <p className={p.price}>
          <small>R$</small>
          <strong>{plan.price}{plan.cents && <small>{plan.cents}</small>}</strong>
          <span>por mês</span>
        </p>
      </div>
      <ul className={p.features}>
        {plan.features.map((feature) => <li key={feature}><IconCheck size={18} />{feature}</li>)}
      </ul>
      <div className={p.action}>
        {isClosed
          ? <p className={p.soon}>Em breve</p>
          : <a href={plan.href} className={p.cta}>{plan.cta} <IconArrowRight size={16} /></a>}
      </div>
    </article>
  )
}

export function Pricing() {
  const [active, setActive] = useState<(typeof TABS)[number]['key']>('school')
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // Setas trocam de aba, como num grupo de abas comum.
  function onKeyDown(event: React.KeyboardEvent, index: number) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next = (index + (event.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length
    setActive(TABS[next].key)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="planos" className={styles.section} aria-labelledby="planos-title">
      <div className={styles.container}>
        {/* O título à esquerda e a escolha do tipo de conta à direita, na mesma linha. */}
        <div className={p.head}>
          <div>
            <h2 id="planos-title" className={`${styles.h2} ${styles.reveal}`}>Escolha o ritmo <span>da sua escola.</span></h2>
            <p className={`${p.lead} ${styles.reveal}`}>
              {PAID_PLANS_ENABLED
                ? 'Sem fidelidade. Comece grátis e mude de plano quando quiser.'
                : 'Comece grátis hoje. Os planos pagos abrem em breve, sem fidelidade.'}
            </p>
          </div>
          <div className={`${p.switch} ${styles.reveal}`} role="tablist" aria-label="Tipo de conta">
            {TABS.map((tab, index) => (
              <button
                key={tab.key}
                ref={(node) => { tabRefs.current[index] = node }}
                type="button"
                role="tab"
                id={`${baseId}-${tab.key}-tab`}
                aria-selected={active === tab.key}
                aria-controls={`${baseId}-${tab.key}-panel`}
                tabIndex={active === tab.key ? 0 : -1}
                onClick={() => setActive(tab.key)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className={p.table}>
          {TABS.map((tab) => (
            <div
              key={tab.key}
              id={`${baseId}-${tab.key}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-${tab.key}-tab`}
              hidden={active !== tab.key}
              className={p.list}
            >
              {tab.plans.map((plan) => <PlanRow key={plan.name} plan={plan} />)}
            </div>
          ))}

          {/* O plano sob medida fecha a lista, no mesmo desenho das outras linhas. */}
          <article className={`${p.row} ${p.custom}`}>
            <div className={p.id}>
              <h3 className={p.name}>Sob medida</h3>
            </div>
            <p className={p.customText}>Para rede de escolas ou instituição, montamos um plano com você.</p>
            <div className={p.action}>
              <a
                href={contactUrl('Olá! Tenho interesse em um plano sob medida do Sonorum.')}
                target="_blank"
                rel="noopener noreferrer"
                className={p.link}
              >
                Falar com a gente <IconArrowRight size={16} />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
