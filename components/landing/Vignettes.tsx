import Image from 'next/image'

import { IconBell, IconCheck } from './icons'
import v from './vignettes.module.css'

// Telas de exemplo de cada recurso. São decorativas: o texto do quadro já diz
// o que cada uma mostra, então ficam escondidas dos leitores de tela.

export function AgendaVignette() {
  return (
    <div className={v.surface} aria-hidden="true">
      <div className={v.mini}>
        <div className={v.miniDay}>
          <small>qua 9</small>
          <div className={`${v.lesson} ${v.tone}`} data-tone="violao"><b>Caio Monteiro</b><span>Violão às 14:00</span></div>
          <div className={v.ghost} />
          <span />
        </div>
        <div className={v.miniDay}>
          <small>qui 10</small>
          <div className={`${v.lesson} ${v.tone}`} data-tone="piano"><b>Helena Prado</b><span>Piano às 10:00</span></div>
          <div className={`${v.lesson} ${v.tone} ${v.dragging}`} data-tone="bateria"><b>Pedro Lacerda</b><span>Bateria às 15:00</span></div>
          <div className={`${v.lesson} ${v.tone}`} data-tone="canto"><b>Lívia Nogueira</b><span>Canto às 18:00</span></div>
        </div>
        <div className={v.miniDay}>
          <small>sex 11</small>
          <div className={`${v.lesson} ${v.tone}`} data-tone="piano"><b>Marina Couto</b><span>Piano às 09:00</span></div>
          <span />
          <div className={`${v.lesson} ${v.tone}`} data-tone="cordas"><b>Alice Furtado</b><span>Violino às 17:00</span></div>
        </div>
      </div>
      <div className={v.popover}>
        <strong>Remarcar a aula de Pedro</strong>
        <span data-active="true"><IconCheck size={14} />Só esta aula</span>
        <span>Esta e as próximas</span>
      </div>
    </div>
  )
}

export function AgendaChips() {
  return (
    <div className={v.agendaChips} aria-hidden="true">
      <span>Repete toda semana</span>
      <span>Sala 2</span>
      <span><Image src="/landing/google-agenda.png" alt="" width={16} height={16} />Google Agenda</span>
    </div>
  )
}

export function LessonVignette() {
  return (
    <div className={`${v.surface} ${v.steps}`} aria-hidden="true">
      <div className={v.step}>
        <b>1</b>
        <div><strong>Planejar</strong><small>Levada de baião, com a partitura anexada</small></div>
      </div>
      <div className={v.step} data-live="true">
        <b>2</b>
        <div>
          <strong>Aula em andamento</strong>
          <small>Caio Monteiro, violão</small>
          <div className={v.pills}><span data-active="true">Presente</span><span>Atrasou</span><span>Faltou</span></div>
        </div>
      </div>
      <div className={v.step}>
        <b>3</b>
        <div><strong>Avaliar</strong><small>Técnica, teoria, repertório e prática</small></div>
      </div>
    </div>
  )
}

const SCORES = [
  { label: 'Técnica', value: 8 },
  { label: 'Teoria', value: 7 },
  { label: 'Repertório', value: 9 },
  { label: 'Prática', value: 8 },
]

export function ReportVignette() {
  return (
    <div className={v.surface} aria-hidden="true">
      <div className={v.mail}>
        <div className={v.mailFrom}>
          <span>EC</span>
          <div><strong>Relatório da aula de violão</strong><small>Escola Compasso para Caio</small></div>
        </div>
        <div className={v.scores}>
          {SCORES.map((score) => (
            <div key={score.label} className={v.score} style={{ '--value': `${score.value * 10}%` } as React.CSSProperties}>
              <span>{score.label}</span><i /><b>{score.value}</b>
            </div>
          ))}
        </div>
        <p className={v.mailNote}>Mão direita bem mais solta. Para a próxima aula, treinar a levada devagar.</p>
      </div>
    </div>
  )
}

/* Igual à biblioteca do app: abas por área do instrumento e, em cada material,
   a foto padrão da área como capa (as mesmas de sonorum-app/public/capas). */
const BOOKS = [
  { cover: 'cordas', instrument: 'Violão', title: 'Primeiros acordes', origin: 'Do catálogo do Sonorum' },
  { cover: 'teclas', instrument: 'Piano', title: 'Leitura na clave de sol', origin: 'Criado pela escola' },
  { cover: 'percussao', instrument: 'Bateria', title: 'Rudimentos', origin: 'Do catálogo do Sonorum' },
  { cover: 'voz', instrument: 'Canto', title: 'Aquecimento vocal', origin: 'Criado pela escola', position: '50% 35%' },
]

export function LibraryVignette() {
  return (
    <div className={v.surface} aria-hidden="true">
      <div className={v.shelfTabs}>
        <span data-active="true">Todos</span><span>Cordas</span><span>Teclas</span><span>Percussão</span><span>Voz</span>
      </div>
      <div className={v.shelf}>
        {BOOKS.map((book) => (
          <div key={book.title} className={v.book}>
            <div className={v.cover}>
              <Image
                src={`/landing/capas/${book.cover}.webp`}
                alt=""
                width={1200}
                height={750}
                sizes="(max-width: 959px) 45vw, 250px"
                style={book.position ? { objectPosition: book.position } : undefined}
              />
              <span className={v.coverPill}>{book.instrument}</span>
            </div>
            <div><strong>{book.title}</strong><small>{book.origin}</small></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PortalVignette() {
  return (
    <div className={v.surface} aria-hidden="true">
      <div className={v.phone}>
        <div className={v.phoneScreen}>
          <p className={v.phoneHello}>Oi, Caio</p>
          <div className={v.phoneCard} data-dark="true">
            <small>Próxima aula</small>
            <strong>Violão na quarta às 17:00</strong>
          </div>
          <div className={v.phoneCard}>
            <small>Material novo</small>
            <strong>Levada de baião</strong>
          </div>
          <div className={v.phoneCard}>
            <div className={v.phoneRow}>
              <div><small>Mensalidade de dezembro</small><strong>R$ 220,00</strong></div>
              <span className={`${v.pill} ${v.pillPaid}`}>Paga</span>
            </div>
          </div>
          <div className={v.phoneCard}>
            <small>Meu progresso</small>
            <svg className={v.spark} viewBox="0 0 160 34" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 28 L26 24 L50 26 L74 18 L98 19 L122 11 L146 8 L158 5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

const CHARGES = [
  { initials: 'HP', tone: 'piano', name: 'Helena Prado', detail: 'Paga no dia 5', amount: 'R$ 220,00', status: 'Pago', pill: v.pillPaid },
  { initials: 'BS', tone: 'canto', name: 'Beatriz Sampaio', detail: 'Vence em 15/12', amount: 'R$ 200,00', status: 'Pendente', pill: v.pillDue },
  { initials: 'PL', tone: 'bateria', name: 'Pedro Lacerda', detail: 'Venceu em 10/12', amount: 'R$ 240,00', status: 'Atrasado', pill: v.pillLate, remind: true },
]

export function ChargesVignette() {
  return (
    <div className={v.ledger} aria-hidden="true">
      <div className={v.totals}>
        <div className={v.total} style={{ '--dot': 'var(--sn-success)' } as React.CSSProperties}><small>Recebido</small><strong>R$ 4.320,00</strong></div>
        <div className={v.total} style={{ '--dot': '#c8962c' } as React.CSSProperties}><small>A receber</small><strong>R$ 1.180,00</strong></div>
        <div className={v.total} style={{ '--dot': 'var(--sn-danger)' } as React.CSSProperties}><small>Em atraso</small><strong>R$ 240,00</strong></div>
      </div>
      <div className={v.rows}>
        {CHARGES.map((charge) => (
          <div key={charge.name} className={`${v.row} ${v.tone}`} data-tone={charge.tone}>
            <span className={v.avatar}>{charge.initials}</span>
            <div><strong>{charge.name}</strong><small>{charge.detail}</small></div>
            <span className={v.amount}>{charge.amount}</span>
            <span>
              <span className={`${v.pill} ${charge.pill}`}>{charge.status}</span>
              {charge.remind && <span className={v.remind}><IconBell size={13} />Lembrar</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
