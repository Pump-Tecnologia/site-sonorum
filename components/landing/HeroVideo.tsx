'use client'

import { useEffect, useRef, useState, type ComponentType } from 'react'

import { IconCheck, IconFolder, IconMail } from './icons'
import s from './heroVideo.module.css'

// "static" é a cena parada, quando o celular não deixa o vídeo tocar: o primeiro
// card fica à mostra. Para quem pede menos movimento, o CSS faz o mesmo.
type Phase = 'static' | 'idle' | 'lesson' | 'material' | 'report'

// O vídeo tem 15,7 s e emenda o fim no começo. A tela do tablet já mostra o
// Sonorum (vem gravada no vídeo); os cards saltam dela no ritmo da cena: a
// professora aponta para o tablet, o Caio toca sozinho, e a aula fecha com o
// relatório. Cada card fica uns 4 s à mostra.
const TIMELINE: { from: number; phase: Phase }[] = [
  { from: 14.5, phase: 'idle' },
  { from: 10.2, phase: 'report' },
  { from: 9.8, phase: 'idle' },
  { from: 5.2, phase: 'material' },
  { from: 4.8, phase: 'idle' },
  { from: 0.5, phase: 'lesson' },
  { from: 0, phase: 'idle' },
]

function phaseAt(seconds: number): Phase {
  return TIMELINE.find((step) => seconds >= step.from)?.phase ?? 'idle'
}

const CARDS: { phase: Phase; Icon: ComponentType<{ size?: number }>; title: string; detail: string }[] = [
  { phase: 'lesson', Icon: IconCheck, title: 'Presença do Caio marcada', detail: 'Aula de violão em andamento' },
  { phase: 'material', Icon: IconFolder, title: 'Material novo para o Caio', detail: 'Levada de baião, com a partitura' },
  { phase: 'report', Icon: IconMail, title: 'Relatório da aula enviado', detail: 'Caio recebeu por e-mail' },
]

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [phase, setPhase] = useState<Phase>('idle')

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    // Com "Reduzir movimento" o vídeo roda igual (câmera parada, sem zoom); só
    // os cards trocam com fade, sem voar da tela (pelo CSS).

    let frame = 0
    const follow = () => {
      setPhase(phaseAt(video.currentTime))
      frame = requestAnimationFrame(follow)
    }
    const start = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(follow) }
    const stop = () => cancelAnimationFrame(frame)

    // Sem autoplay (modo economia do celular, por exemplo) a cena fica parada.
    const play = () => { video.play().catch(() => setPhase('static')) }

    // Só roda enquanto a hero está na tela.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) play()
      else video.pause()
    }, { threshold: 0.25 })

    video.addEventListener('play', start)
    video.addEventListener('pause', stop)
    observer.observe(video)
    return () => {
      stop()
      video.removeEventListener('play', start)
      video.removeEventListener('pause', stop)
      observer.disconnect()
    }
  }, [])

  const popping = phase === 'lesson' || phase === 'material' || phase === 'report'

  return (
    <figure className={s.stage} data-phase={phase}>
      <figcaption className="sr-only">
        Uma aula de violão com o Sonorum aberto no tablet: a presença do aluno é marcada, o material chega para ele e
        o relatório da aula é enviado.
      </figcaption>

      <div className={s.frame}>
        <video
          ref={videoRef}
          className={s.video}
          width={1280}
          height={720}
          poster="/landing/aula-capa.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/landing/aula.webm" type="video/webm" />
          <source src="/landing/aula.mp4" type="video/mp4" />
        </video>

        <div className={s.layer} aria-hidden="true">
          {/* A tela acende quando um card sai dela. */}
          {popping && <span key={phase} className={s.flash} />}
          {CARDS.map(({ phase: show, Icon, title, detail }) => (
            <div key={show} className={s.card} data-show={show}>
              <div className={s.cardBody}>
                <span className={s.cardIcon}><Icon size={13} /></span>
                <span>{title}<small>{detail}</small></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </figure>
  )
}
