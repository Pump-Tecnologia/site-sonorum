export const launchMode = process.env.SONORUM_LAUNCH_MODE !== 'false'

export function launchDate(): string | null {
  const date = process.env.SONORUM_LAUNCH_AT ?? '2026-12-10T00:00:00-03:00'
  // Require an explicit timezone so every visitor sees the same instant.
  if (!date || !/(Z|[+-]\d{2}:\d{2})$/.test(date) || !Number.isFinite(Date.parse(date))) return null
  return new Date(date).toISOString()
}
