import { appUrl } from '@/lib/site'

export const INSTAGRAM_URL = 'https://www.instagram.com/sonorumapp/'

export const REGISTER_URL = appUrl('/register')
export const LOGIN_URL = appUrl('/login')

export type PaidPlan = 'professional' | 'premium' | 'solo' | 'solo_pro'

// Venda dos planos pagos. Acompanha PAID_PLANS_ENABLED do app
// (lib/constants/plans.ts no sonorum-app): os dois mudam juntos.
export const PAID_PLANS_ENABLED: boolean = false

// Leva ao cadastro já com o plano escolhido; com a venda aberta, o app segue
// direto para o pagamento desse plano.
export function subscribeUrl(plan: PaidPlan | 'solo_free'): string {
  return appUrl(`/register?plan=${plan}`)
}

// Contato comercial: WhatsApp quando o número estiver configurado no deploy;
// sem número, o Instagram da marca (o link do wa.me sem número não funciona).
export function contactUrl(message = 'Olá! Quero conhecer o Sonorum.'): string {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_SALES_NUMBER ?? '').replace(/\D/g, '')
  if (!number) return INSTAGRAM_URL
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
