import type { CSSProperties } from 'react'

import a from './audiences.module.css'
import styles from './landing.module.css'

// Para quem: uma pauta com três compassos, um por perfil. Cada compasso tem
// uma semibreve, que sobe um pouco a cada perfil, ligada às outras, da aula
// particular até a escola inteira. Sem quadro e sem cards, para não repetir o desenho dos Recursos.
const AUDIENCES = [
  { role: 'Professor particular', text: 'Dá a aula, marca o horário e ainda cobra.' },
  { role: 'Professor de escola', text: 'Entra na sala sabendo onde o aluno parou.' },
  { role: 'Dono de escola', text: 'Enxerga a escola sem precisar perguntar.' },
]

// Altura de cada nota na pauta, contada em espaços a partir da primeira linha
// (de 0 a 4): a nota sobe um pouco a cada compasso.
const NOTE_STEPS = [3.5, 2, 0.5]

export function Audiences() {
  return (
    <section id="para-quem" className={`${styles.section} ${styles.sectionTight}`} aria-labelledby="para-quem-title">
      <div className={styles.container}>
        <h2 id="para-quem-title" className={`${styles.h2} ${a.title} ${styles.reveal}`}>
          Da aula particular <span>à escola inteira.</span>
        </h2>

        <div className={a.score}>
          <div className={a.staff} aria-hidden="true">
            {NOTE_STEPS.map((step) => (
              <span key={step} className={a.measure}>
                <i className={a.note} style={{ '--step': step } as CSSProperties} />
              </span>
            ))}
            <svg className={a.slur} viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C6 30 52 -45 100 0" pathLength={1} vectorEffect="non-scaling-stroke" />
            </svg>
          </div>

          <ul className={a.list}>
            {AUDIENCES.map(({ role, text }) => (
              <li key={role} className={a.column}>
                <h3 className={a.role}>{role}</h3>
                <p className={a.text}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
