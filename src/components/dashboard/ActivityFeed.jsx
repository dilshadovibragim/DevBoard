import { History } from 'lucide-react'
import EmptyState from '../ui/EmptyState.jsx'
import { formatRelativeTime } from '../../utils/dates.js'
import styles from './Dashboard.module.css'

export default function ActivityFeed({ items }) {
  if (items.length === 0) {
    return <EmptyState icon={History} title="No activity yet">Create or complete a task and it will show up here.</EmptyState>
  }
  return (
    <ul className={styles.activity}>
      {items.map((item) => (
        <li key={item.id} className={styles.activityItem}>
          <span className={styles.activityText}>
            <span className={item.done ? styles.doneMark : undefined}>{item.done ? '✓ ' : '+ '}</span>
            {item.text}
          </span>
          <time className={styles.activityTime} dateTime={item.at}>{formatRelativeTime(item.at)}</time>
        </li>
      ))}
    </ul>
  )
}
