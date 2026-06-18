// O site de marketing (sonorum.com.br) e o app (app.sonorum.com.br) são apps
// separados. Links de conversão (entrar/criar conta) apontam para o app.
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.sonorum.com.br').replace(/\/$/, '')

// URL pública deste site (para canonical/sitemap/robots).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sonorum.com.br').replace(/\/$/, '')

export function appUrl(path: string): string {
  return `${APP_URL}${path.startsWith('/') ? path : `/${path}`}`
}
