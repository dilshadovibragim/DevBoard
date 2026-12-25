const pad = (n) => String(n).padStart(2, '0')

/** Local calendar date as YYYY-MM-DD (no timezone surprises). */
export function toISODate(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export const todayISO = () => toISODate()

export function parseISODate(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function isValidISODate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  return toISODate(parseISODate(value)) === value
}

const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
const longDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})
const dayLabel = new Intl.DateTimeFormat('en-US', { weekday: 'short', day: 'numeric' })

export const formatDate = (iso) => (isValidISODate(iso) ? shortDate.format(parseISODate(iso)) : '')
export const formatLongDate = (date = new Date()) => longDate.format(date)
export const formatDayLabel = (iso) => dayLabel.format(parseISODate(iso))

export function diffInDays(fromISO, toISO) {
  return Math.round((parseISODate(toISO) - parseISODate(fromISO)) / 86_400_000)
}

/** "Today", "Tomorrow", "In 3 days", "2 days ago" ... */
export function relativeDay(iso) {
  const days = diffInDays(todayISO(), iso)
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  if (days === -1) return 'Yesterday'
  return days > 0 ? `In ${days} days` : `${-days} days ago`
}

export function dateFromTimestamp(timestamp) {
  return toISODate(new Date(timestamp))
}

export function lastNDays(count) {
  const today = new Date()
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (count - 1 - index))
    return toISODate(date)
  })
}

export function formatRelativeTime(timestamp, now = Date.now()) {
  const time = new Date(timestamp).getTime()
  if (Number.isNaN(time)) return ''
  const seconds = Math.max(0, Math.round((now - time) / 1000))
  if (seconds < 60) return 'just now'
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} h ago`
  const days = Math.round(hours / 24)
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`
  return formatDate(dateFromTimestamp(timestamp))
}
