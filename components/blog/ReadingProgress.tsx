'use client'

import { useEffect, useRef } from 'react'

import b from './blog.module.css'

// Barra fina de menta no topo, que acompanha a leitura do artigo (do começo ao
// fim do elemento `targetId`, não da página inteira). Anima só transform, uma
// vez por quadro.
export function ReadingProgress({ targetId }: { targetId: string }) {
  const fill = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const target = document.getElementById(targetId)
      if (!target || !fill.current) return
      const { top, height } = target.getBoundingClientRect()
      const total = height - window.innerHeight
      const ratio = total > 0 ? Math.min(1, Math.max(0, -top / total)) : 1
      fill.current.style.transform = `scaleX(${ratio})`
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [targetId])

  return (
    <div className={b.progress} aria-hidden="true">
      <div ref={fill} className={b.progressFill} />
    </div>
  )
}
