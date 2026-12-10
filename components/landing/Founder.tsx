import Image from 'next/image'

import f from './founder.module.css'
import styles from './landing.module.css'

// Fundador: uma faixa escura de ponta a ponta, entre as seções claras. A foto
// da aula do Matheus se dissolve no escuro, sem moldura, e o depoimento fica ao
// lado. Falas do Matheus aprovadas no post de apresentação (carrossel do Instagram).
export function Founder() {
  return (
    <section className={f.band} aria-labelledby="founder-title">
      <div className={f.photo}>
        <Image
          src="/landing/matheus-aula.jpg"
          alt="Matheus Ferreira dando aula de bateria"
          width={1300}
          height={975}
          sizes="(max-width: 959px) 100vw, 62vw"
        />
      </div>

      <div className={styles.container}>
        <div className={f.copy}>
          <h2 id="founder-title" className={`${styles.h2} ${f.title}`}>
            Pensado por quem <span>vive a sala de aula.</span>
          </h2>
          <figure className={f.figure}>
            <blockquote className={f.quote}>
              <p>
                “Eu fechava a última aula do dia e ainda tinha cobrança pra conferir, aula pra remarcar e material pra
                mandar. <strong>Então ajudei a criar o que eu queria ter.</strong>”
              </p>
            </blockquote>
            <figcaption className={f.author}>
              <strong>Matheus Ferreira</strong>
              <span>Professor de bateria e cofundador do Sonorum</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
