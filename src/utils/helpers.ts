import type { LiveUntilPreset } from './constants'

/** Total marks = correct marks × number of questions. */
export function computeTotalMarks(correctMarks: number, totalQuestions: number): number {
  const m = Number(correctMarks) || 0
  const q = Number(totalQuestions) || 0
  return m * q
}

/** Format an ISO date string into a short, readable date. */
export function formatDate(iso?: string | null): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Resolve a "Live Until" preset into an ISO expiry date (or null for "always").
 * `custom` callers should pass an explicit date+time instead of using this.
 */
export function presetToExpiry(preset: LiveUntilPreset, from: Date = new Date()): string | null {
  const d = new Date(from)
  switch (preset) {
    case 'always':
    case 'custom':
      return null
    case '1w':
      d.setDate(d.getDate() + 7)
      break
    case '2w':
      d.setDate(d.getDate() + 14)
      break
    case '3w':
      d.setDate(d.getDate() + 21)
      break
    case '1m':
      d.setMonth(d.getMonth() + 1)
      break
  }
  return d.toISOString()
}

/** Combine a `yyyy-mm-dd` date and `hh:mm` time input into an ISO string. */
export function combineDateTime(date: string, time: string): string | null {
  if (!date) return null
  const composed = time ? `${date}T${time}` : `${date}T00:00`
  const d = new Date(composed)
  return Number.isNaN(d.getTime()) ? null : d.toISOString()
}

/** Read a human-friendly message out of an axios/error object. */
export function getErrorMessage(err: unknown, fallback = 'Something went wrong'): string {
  if (typeof err === 'object' && err !== null) {
    // axios error shape
    const anyErr = err as {
      response?: { data?: { message?: string; errors?: { msg?: string }[] } }
      message?: string
    }
    const data = anyErr.response?.data
    if (data?.message) return data.message
    if (data?.errors?.length && data.errors[0].msg) return data.errors[0].msg
    if (anyErr.message) return anyErr.message
  }
  return fallback
}
