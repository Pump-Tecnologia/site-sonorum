import Image from 'next/image'

import { IconAlert, IconCalendar, IconChart, IconCheck, IconFolder, IconHome, IconMail, IconUsers, IconWallet } from './icons'
import v from './vignettes.module.css'

type Tone = 'piano' | 'violao' | 'cordas' | 'canto' | 'bateria'
type Lesson = { name: string; what: string; time: string; tone: Tone } | null

// Semana do lançamento (7 a 11 de dezembro), com alunos de exemplo.
const WEEK: { label: string; day: number; today?: boolean; lessons: Lesson[] }[] = [
  { label: 'seg', day: 7, lessons: [
    { name: 'Helena Prado', what: 'Piano', time: '09:00', tone: 'piano' },
    { name: 'Caio Monteiro', what: 'Violão', time: '14:00', tone: 'violao' },
    null,
    { name: 'Lívia Nogueira', what: 'Canto', time: '18:00', tone: 'canto' },
  ] },
  { label: 'ter', day: 8, lessons: [
    { name: 'Alice Furtado', what: 'Violino', time: '10:00', tone: 'cordas' },
    { name: 'Marina Couto', what: 'Piano', time: '14:00', tone: 'piano' },
    null,
    { name: 'Beatriz Sampaio', what: 'Canto', time: '18:00', tone: 'canto' },
  ] },
  { label: 'qua', day: 9, lessons: [
    null,
    { name: 'Pedro Lacerda', what: 'Bateria', time: '15:00', tone: 'bateria' },
    { name: 'Caio Monteiro', what: 'Violão', time: '17:00', tone: 'violao' },
    { name: 'Enzo Tavares', what: 'Teclado', time: '19:00', tone: 'piano' },
  ] },
  { label: 'qui', day: 10, today: true, lessons: [
    { name: 'Helena Prado', what: 'Piano', time: '10:00', tone: 'piano' },
    { name: 'Gabriel Rezende', what: 'Guitarra', time: '16:00', tone: 'violao' },
    { name: 'Theo Barreto', what: 'Bateria', time: '17:00', tone: 'bateria' },
    null,
  ] },
  { label: 'sex', day: 11, lessons: [
    { name: 'Marina Couto', what: 'Piano', time: '09:00', tone: 'piano' },
    { name: 'Pedro Lacerda', what: 'Bateria', time: '15:00', tone: 'bateria' },
    null,
    { name: 'Lívia Nogueira', what: 'Canto', time: '19:00', tone: 'canto' },
  ] },
]

const RAIL = [IconHome, IconCalendar, IconUsers, IconFolder, IconWallet, IconChart]

export function HeroVisual() {
  return (
    <figure className={v.stage}>
      <figcaption className="sr-only">
        Agenda da semana no Sonorum, com aulas de piano, violão, canto, violino e bateria, aviso de sala ocupada,
        mensalidade paga e relatório da aula enviado ao aluno.
      </figcaption>
      <div className={v.window} aria-hidden="true">
        <div className={v.rail}>
          <Image src="/brand/logo-vazado.png" alt="" width={26} height={26} />
          {RAIL.map((Icon, index) => (
            <span key={index} className={v.railItem} data-active={index === 1}><Icon size={18} /></span>
          ))}
        </div>
        <div className={v.windowMain}>
          <div className={v.windowTop}>
            <div>
              <small>Agenda</small>
              <strong>7 a 11 de dezembro</strong>
            </div>
            <div className={v.segment}>
              <span>Mês</span><span data-active="true">Semana</span><span>Dia</span>
            </div>
            <span className={v.newLesson}>+ Nova aula</span>
          </div>
          <div className={v.week}>
            {WEEK.map((day) => (
              <div key={day.day} className={v.day}>
                <div className={v.dayHead} data-today={day.today ?? false}>
                  {day.label}
                  <b>{day.day}</b>
                </div>
                {day.lessons.map((lesson, index) => lesson ? (
                  <div key={index} className={`${v.lesson} ${v.tone}`} data-tone={lesson.tone}>
                    <b>{lesson.name}</b>
                    <span>{lesson.what} às {lesson.time}</span>
                  </div>
                ) : <span key={index} />)}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`${v.chip} ${v.chipWarn}`} aria-hidden="true">
        <span className={v.chipIcon}><IconAlert size={18} /></span>
        <span>Sala 2 já está ocupada às 15:00<small>Escolha outro horário ou outra sala</small></span>
      </div>
      <div className={`${v.chip} ${v.chipPaid}`} aria-hidden="true">
        <span className={v.chipIcon}><IconCheck size={18} /></span>
        <span>Mensalidade de dezembro paga<small>Helena Prado pagou com Pix</small></span>
      </div>
      <div className={`${v.chip} ${v.chipMail}`} aria-hidden="true">
        <span className={v.chipIcon}><IconMail size={18} /></span>
        <span>Relatório da aula enviado<small>Caio recebeu por e-mail</small></span>
      </div>
    </figure>
  )
}
