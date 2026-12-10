import { HeroVideo } from './HeroVideo'
import { IconArrowRight, IconCheck } from './icons'
import styles from './landing.module.css'
import { REGISTER_URL } from './links'

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.staff} aria-hidden="true"><span /><span /><span /><span /><span /></div>
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <h1 id="hero-title" className={styles.heroTitle}>
            Menos planilha. <span>Mais música.</span>
          </h1>
          <p className={styles.heroLead}>
            Agenda, alunos, material da aula e mensalidades num lugar só. Para escolas de música e para quem dá aula
            sozinho.
          </p>
          <div className={styles.heroCtas}>
            <a href={REGISTER_URL} className={`${styles.btn} ${styles.btnPrimary}`}>
              Criar conta grátis <IconArrowRight size={18} />
            </a>
            <a href="#planos" className={`${styles.btn} ${styles.btnSoft}`}>Ver os planos</a>
          </div>
          <p className={styles.heroNote}><IconCheck size={18} />Comece grátis, sem cartão de crédito.</p>
        </div>
        <HeroVideo />
      </div>
    </section>
  )
}
