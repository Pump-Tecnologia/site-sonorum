// Ícones de traço fino (1.5), no mesmo desenho da página de lançamento.
import type { ReactNode } from 'react'

function Svg({ size = 20, children }: { size?: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

type IconProps = { size?: number }

export const IconArrowRight = ({ size }: IconProps) => (
  <Svg size={size}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></Svg>
)

export const IconCheck = ({ size }: IconProps) => (
  <Svg size={size}><path d="m5 12 4 4L19 6" /></Svg>
)

export const IconCalendar = ({ size }: IconProps) => (
  <Svg size={size}><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M8 3v4M16 3v4M3.5 10h17" /></Svg>
)

export const IconUsers = ({ size }: IconProps) => (
  <Svg size={size}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 20a6.5 6.5 0 0 0-3-5.5" /></Svg>
)

export const IconUserPlus = ({ size }: IconProps) => (
  <Svg size={size}><circle cx="10" cy="8" r="3.5" /><path d="M3.5 20a6.5 6.5 0 0 1 13 0" /><path d="M19 8v6M16 11h6" /></Svg>
)

export const IconWallet = ({ size }: IconProps) => (
  <Svg size={size}><rect x="3" y="6" width="18" height="13.5" rx="3" /><path d="M3 10h18" /><path d="M16.5 15h1.5" /></Svg>
)

export const IconFolder = ({ size }: IconProps) => (
  <Svg size={size}><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /></Svg>
)

export const IconHome = ({ size }: IconProps) => (
  <Svg size={size}><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" /><path d="M9.5 20.5v-5h5v5" /></Svg>
)

export const IconChart = ({ size }: IconProps) => (
  <Svg size={size}><path d="M4 4v16h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></Svg>
)

export const IconBell = ({ size }: IconProps) => (
  <Svg size={size}><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></Svg>
)

export const IconPaste = ({ size }: IconProps) => (
  <Svg size={size}><rect x="6" y="4.5" width="12" height="16" rx="2.5" /><path d="M9.5 3.5h5v2.5h-5z" /><path d="M9 11h6M9 14.5h6" /></Svg>
)

export const IconLayers = ({ size }: IconProps) => (
  <Svg size={size}><path d="m12 4 8.5 4.5L12 13 3.5 8.5z" /><path d="m3.5 12.5 8.5 4.5 8.5-4.5" /></Svg>
)

export const IconBadge = ({ size }: IconProps) => (
  <Svg size={size}><circle cx="12" cy="10" r="5.5" /><path d="m8.5 14.5-1.5 6 5-2.5 5 2.5-1.5-6" /></Svg>
)

export const IconTeach = ({ size }: IconProps) => (
  <Svg size={size}><circle cx="8" cy="7" r="3" /><path d="M3 20v-3.5A4.5 4.5 0 0 1 7.5 12H10l4-3" /><rect x="13" y="4" width="8" height="6" rx="1.5" /></Svg>
)

export const IconMenu = ({ size }: IconProps) => (
  <Svg size={size}><path d="M4 8h16M4 16h16" /></Svg>
)

export const IconClose = ({ size }: IconProps) => (
  <Svg size={size}><path d="m6 6 12 12M18 6 6 18" /></Svg>
)

export const IconPlus = ({ size }: IconProps) => (
  <Svg size={size}><path d="M12 5v14M5 12h14" /></Svg>
)

export const IconInstagram = ({ size }: IconProps) => (
  <Svg size={size}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></Svg>
)

export const IconAlert = ({ size }: IconProps) => (
  <Svg size={size}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5v5M12 16h.01" /></Svg>
)

export const IconMail = ({ size }: IconProps) => (
  <Svg size={size}><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m4 7 8 6 8-6" /></Svg>
)

export const IconClock = ({ size }: IconProps) => (
  <Svg size={size}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Svg>
)

export const IconChevronRight = ({ size }: IconProps) => (
  <Svg size={size}><path d="m9 6 6 6-6 6" /></Svg>
)

export const IconChevronDown = ({ size }: IconProps) => (
  <Svg size={size}><path d="m6 9 6 6 6-6" /></Svg>
)
