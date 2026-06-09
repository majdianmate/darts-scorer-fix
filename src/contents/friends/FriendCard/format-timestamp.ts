import type { Timestamp } from 'firebase/firestore'

function toDate(value: Timestamp): Date {
  if (typeof value.toDate === 'function') {
    return value.toDate()
  }

  return new Date(value as unknown as string)
}

export function formatTimestamp(value: Timestamp | undefined | null): string {
  if (!value) return '—'

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(toDate(value))
}

export function formatDate(value: Timestamp | undefined | null): string {
  if (!value) return '—'

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
  }).format(toDate(value))
}
