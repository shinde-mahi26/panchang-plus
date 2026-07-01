/**
 * Shared text safety helpers for future user-generated content.
 *
 * React escapes normal string rendering, so this is mainly for event titles,
 * notes, and other values before they are stored, searched, exported, or sent
 * to a future backend. Do not use this as a substitute for server validation.
 */
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g

export function sanitizeUserText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return ''

  return value
    .replace(CONTROL_CHARS, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength)
}

export interface EventDraftInput {
  title: unknown
  notes?: unknown
  start?: unknown
  end?: unknown
}

export interface SafeEventDraft {
  title: string
  notes: string
  start: Date | null
  end: Date | null
}

export function sanitizeEventDraft(input: EventDraftInput): SafeEventDraft {
  const start = input.start ? new Date(String(input.start)) : null
  const end = input.end ? new Date(String(input.end)) : null

  return {
    title: sanitizeUserText(input.title, 120),
    notes: sanitizeUserText(input.notes, 2000),
    start: start && !Number.isNaN(start.getTime()) ? start : null,
    end: end && !Number.isNaN(end.getTime()) ? end : null,
  }
}

export function isSafeEventDraft(input: SafeEventDraft): boolean {
  if (!input.title) return false
  if (!input.start || !input.end) return false
  return input.end.getTime() >= input.start.getTime()
}
