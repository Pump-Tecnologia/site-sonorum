import { NextResponse, type NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  if (process.env.SONORUM_LAUNCH_MODE === 'false') return NextResponse.next()
  const path = request.nextUrl.pathname
  const allowed = path === '/' || path === '/privacidade' || path === '/termos' || path === '/api/launch' || path === '/robots.txt' || path === '/sitemap.xml'
    || path === '/icon.png' || path === '/apple-icon.png' || path === '/favicon.ico'
    || path === '/launch/professor-violao.jpeg'
    || path.startsWith('/_next/') || path.startsWith('/brand/')
  const response = allowed ? NextResponse.next() : new NextResponse('Página indisponível.', { status: 404 })
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive')
  return response
}
export const config = { matcher: '/:path*' }
