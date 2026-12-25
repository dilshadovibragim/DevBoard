import { PriorityBadge } from '../ui/Badge.jsx'
import { formatDate, relativeDay } from '../../utils/dates.js'
import styles from './Dashboard.module.css'

/** items: [{ id, title, date, priority?, overdue? }] */
export default function AgendaList({ items, emptyText }) {
  if (items.length === 0) return <p className={styles.agendaEmpty}>{emptyText}</p>
  return (
    <ul className={styles.agenda}>
      {items.map((item) => (
        <li key={item.id} className={`${styles.agendaItem} ${item.overdue ? styles.agendaItemOverdue : ''}`}>
          <span className={styles.agendaTitle}>{item.title}</span>
          <span className={styles.agendaMeta}>
            {item.priority && <PriorityBadge priority={item.priority} />}
            {item.overdue && <span className="badge badge--danger">Overdue</span>}
            <span>{relativeDay(item.date)} · {formatDate(item.date)}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

export const taskToAgendaItem = (task, overdue = false) => ({
  id: task.id,
  title: task.title,
  date: task.dueDate,
  priority: task.priority,
  overdue,
})
