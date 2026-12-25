const PRIORITY_TONE = { Low: 'neutral', Medium: 'info', High: 'danger' }
const STATUS_TONE = { Todo: 'neutral', 'In Progress': 'warn', Done: 'accent' }

export function PriorityBadge({ priority }) {
  return <span className={`badge badge--${PRIORITY_TONE[priority]}`}>{priority}</span>
}

export function StatusBadge({ status }) {
  return <span className={`badge badge--${STATUS_TONE[status]}`}>{status}</span>
}
