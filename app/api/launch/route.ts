import { NextResponse, type NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  // Browser submissions must originate on this site; never accept cross-site forms.
  if (request.headers.get('origin') !== request.nextUrl.origin) return NextResponse.json({ error: 'Origem inválida.' }, { status: 403 })
  if (Number(request.headers.get('content-length') ?? 0) > 4096) return NextResponse.json({ error: 'Requisição inválida.' }, { status: 413 })
  let data: Record<string, unknown>
  try { data = await request.json() } catch { return NextResponse.json({ error: 'Dados inválidos.' }, { status: 400 }) }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return NextResponse.json({ error: 'Dados inválidos.' }, { status: 400 })
  if (typeof data.website === 'string' && data.website.trim()) return NextResponse.json({ ok: true })
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : ''
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || data.consent !== true) {
    return NextResponse.json({ error: 'Informe seu e-mail e aceite receber as novidades.' }, { status: 400 })
  }
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return NextResponse.json({ error: 'Inscrições temporariamente indisponíveis.' }, { status: 503 })
  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/launch_subscribers?on_conflict=email`, {
      method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(10000),
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({ email, consent_version: 'launch-v1', source: 'sonorum-launch' }),
    })
    if (!response.ok) return NextResponse.json({ error: 'Não foi possível salvar a inscrição.' }, { status: 503 })
    return NextResponse.json({ ok: true })
  } catch { return NextResponse.json({ error: 'Serviço temporariamente indisponível.' }, { status: 503 }) }
}
