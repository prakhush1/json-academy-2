export type ParseResult =
  | { ok: true;  data: unknown }
  | { ok: false; error: string; line?: number; col?: number }

export function parseJSON(src: string): ParseResult {
  try {
    return { ok: true, data: JSON.parse(src) }
  } catch (e) {
    const msg = (e as Error).message
    const lineMatch = msg.match(/line (\d+)/)
    const colMatch  = msg.match(/column (\d+)/)
    return {
      ok: false,
      error: msg,
      line: lineMatch ? parseInt(lineMatch[1]) : undefined,
      col:  colMatch  ? parseInt(colMatch[1])  : undefined,
    }
  }
}

export function prettyJSON(data: unknown, indent: number | string): string {
  return JSON.stringify(data, null, indent)
}

export function sortKeys(obj: unknown, dir: 'asc' | 'desc'): unknown {
  if (Array.isArray(obj)) return obj.map(v => sortKeys(v, dir))
  if (obj && typeof obj === 'object') {
    const keys = Object.keys(obj).sort(dir === 'desc' ? (a, b) => b.localeCompare(a) : undefined)
    const out: Record<string, unknown> = {}
    for (const k of keys) out[k] = sortKeys((obj as Record<string, unknown>)[k], dir)
    return out
  }
  return obj
}

export function countKeys(obj: unknown, n = 0): number {
  if (!obj || typeof obj !== 'object') return n
  if (Array.isArray(obj)) return obj.reduce<number>((a, v) => countKeys(v, a), n)
  return Object.values(obj as object).reduce<number>((a, v) => countKeys(v, a + 1), n)
}

export function downloadBlob(content: string, name: string, mime = 'text/plain') {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type: mime }))
  a.download = name
  a.click()
  URL.revokeObjectURL(a.href)
}

export const SAMPLE = JSON.stringify({
  id: 1001,
  name: 'Alice Johnson',
  email: 'alice@example.com',
  role: 'admin',
  active: true,
  score: 98.5,
  tags: ['developer', 'typescript', 'api'],
  address: { street: '123 Main St', city: 'San Francisco', zip: '94102', country: 'US' },
  createdAt: '2024-01-15T10:30:00Z',
}, null, 2)
