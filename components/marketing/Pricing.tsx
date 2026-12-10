import Link from 'next/link'

import { IconArrow, IconCheck } from '@/components/marketing/icons'
import styles from '@/components/marketing/marketing.module.css'
import { appUrl } from '@/lib/site'

// Leva ao cadastro já com o plano escolhido; ao criar a conta, vai direto pro
// pagamento (checkout do plano), sem passar por tela de planos de novo.
function subscribeLink(plan: 'professional' | 'premium' | 'solo' | 'solo_pro'): string {
  return appUrl(`/register?plan=${plan}`)
}

// Plano sob medida não tem auto-serviço: leva ao contato comercial (WhatsApp).
function customPlanContactLink(): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_SALES_NUMBER ?? ''
  const message = encodeURIComponent('Olá! Tenho interesse em um plano sob medida do Sonorum.')
  return `https://wa.me/${number}?text=${message}`
}

export function Pricing() {
  return (
    <section id="pricing" className={styles.pricing}>
      <div className={styles.container}>
        <div className={styles.sectionIntro}>
          <span className={`${styles.sectionLabel} ${styles.sectionLabelLight}`}>Planos</span>
          <h2 className={`${styles.sectionH2} ${styles.sectionH2Light}`}>
            Escolha o ritmo
            <br />
            <em>da sua escola.</em>
          </h2>
          <p className={`${styles.sectionSub} ${styles.sectionSubLight}`}>
            Sem fidelidade. Sem taxa de instalação. Cancele quando quiser.
          </p>
        </div>

        <div className={styles.pricingCards}>
          {/* Essencial */}
          <div className={styles.planCard}>
            <p className={styles.planName}>Essencial</p>
            <div className={styles.planPrice}>
              <span className={styles.planAmount}>R$ 0</span>
              <span className={styles.planPeriod}>/mês</span>
            </div>
            <p className={styles.planDesc}>
              Para professores particulares começando a se organizar.
            </p>
            <ul className={styles.planFeatures}>
              <li><IconCheck /> Até 5 alunos</li>
              <li><IconCheck /> Agenda compartilhada</li>
              <li><IconCheck /> Portal do aluno</li>
              <li><IconCheck /> Biblioteca pedagógica</li>
            </ul>
            <Link href={appUrl('/register')} className={`${styles.planCta} ${styles.planCtaGhost}`}>
              Começar grátis
            </Link>
          </div>

          {/* Profissional — featured */}
          <div className={`${styles.planCard} ${styles.planCardFeatured}`}>
            <span className={styles.planBadge}>Mais escolhido</span>
            <p className={styles.planName}>Profissional</p>
            <div className={styles.planPrice}>
              <span className={styles.planAmount}>R$ 99</span>
              <span className={styles.planPeriod}>/mês</span>
            </div>
            <p className={styles.planDesc}>
              Para escolas em crescimento que precisam de controle total.
            </p>
            <ul className={styles.planFeatures}>
              <li><IconCheck /> Tudo do Essencial</li>
              <li><IconCheck /> Alunos ilimitados</li>
              <li><IconCheck /> Professores ilimitados</li>
              <li><IconCheck /> Financeiro: matrículas e cobranças</li>
              <li><IconCheck /> Relatório da aula com notas, enviado ao aluno</li>
            </ul>
            <Link href={subscribeLink('professional')} className={`${styles.planCta} ${styles.planCtaPrimary}`}>
              Assinar Profissional
              <IconArrow />
            </Link>
          </div>

          {/* Premium */}
          <div className={styles.planCard}>
            <p className={styles.planName}>Premium</p>
            <div className={styles.planPrice}>
              <span className={styles.planAmount}>R$ 199</span>
              <span className={styles.planPeriod}>/mês</span>
            </div>
            <p className={styles.planDesc}>
              Para instituições que querem identidade própria e suporte dedicado.
            </p>
            <ul className={styles.planFeatures}>
              <li><IconCheck /> Tudo do Profissional</li>
              <li><IconCheck /> Logo e nome da sua escola no app</li>
              <li><IconCheck /> Suporte prioritário</li>
              <li><IconCheck /> Onboarding dedicado</li>
            </ul>
            <Link href={subscribeLink('premium')} className={`${styles.planCta} ${styles.planCtaGhost}`}>
              Assinar Premium
              <IconArrow />
            </Link>
          </div>
        </div>

        {/* Planos do professor autônomo — dá aula sozinho, sem escola por trás */}
        <div className={styles.soloIntro}>
          <span className={styles.planCustomTag}>Professor autônomo</span>
          <p>Dá aula sozinho? Também tem plano do seu tamanho.</p>
        </div>
        <div className={styles.soloCards}>
          {/* Solo Essencial */}
          <div className={styles.planCard}>
            <p className={styles.planName}>Solo Essencial</p>
            <div className={styles.planPrice}>
              <span className={styles.planAmount}>R$ 0</span>
              <span className={styles.planPeriod}>/mês</span>
            </div>
            <p className={styles.planDesc}>
              Pra começar a organizar suas aulas sem gastar nada.
            </p>
            <ul className={styles.planFeatures}>
              <li><IconCheck /> Até 5 alunos</li>
              <li><IconCheck /> Agenda e portal do aluno</li>
              <li><IconCheck /> Biblioteca pedagógica</li>
            </ul>
            <Link href={appUrl('/register?plan=solo_free')} className={`${styles.planCta} ${styles.planCtaGhost}`}>
              Começar grátis
            </Link>
          </div>

          {/* Solo */}
          <div className={styles.planCard}>
            <p className={styles.planName}>Solo</p>
            <div className={styles.planPrice}>
              <span className={styles.planAmount}>R$ 49,90</span>
              <span className={styles.planPeriod}>/mês</span>
            </div>
            <p className={styles.planDesc}>
              Pra organizar a rotina de quem ensina sozinho.
            </p>
            <ul className={styles.planFeatures}>
              <li><IconCheck /> Alunos ilimitados</li>
              <li><IconCheck /> Agenda e portal do aluno</li>
              <li><IconCheck /> Financeiro completo</li>
              <li><IconCheck /> Biblioteca pedagógica</li>
            </ul>
            <Link href={subscribeLink('solo')} className={`${styles.planCta} ${styles.planCtaGhost}`}>
              Assinar Solo
              <IconArrow />
            </Link>
          </div>

          {/* Solo Pro */}
          <div className={`${styles.planCard} ${styles.planCardFeatured}`}>
            <p className={styles.planName}>Solo Pro</p>
            <div className={styles.planPrice}>
              <span className={styles.planAmount}>R$ 99,90</span>
              <span className={styles.planPeriod}>/mês</span>
            </div>
            <p className={styles.planDesc}>
              Pra quem quer mandar um relatório a cada aula.
            </p>
            <ul className={styles.planFeatures}>
              <li><IconCheck /> Tudo do Solo</li>
              <li><IconCheck /> Relatório da aula com notas, enviado ao aluno</li>
            </ul>
            <Link href={subscribeLink('solo_pro')} className={`${styles.planCta} ${styles.planCtaPrimary}`}>
              Assinar Solo Pro
              <IconArrow />
            </Link>
          </div>
        </div>

        {/* Plano sob medida — sem auto-serviço, leva ao contato comercial */}
        <div className={styles.planCustom}>
          <div className={styles.planCustomText}>
            <span className={styles.planCustomTag}>Sob medida</span>
            <h3>Precisa de algo além do Premium?</h3>
            <p>
              Recursos exclusivos, integrações dedicadas e atendimento sob medida para redes e
              instituições. Preço sob consulta.
            </p>
          </div>
          <a
            href={customPlanContactLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btn} ${styles.btnDark}`}
          >
            Falar com a gente
            <IconArrow />
          </a>
        </div>
      </div>
    </section>
  )
}
