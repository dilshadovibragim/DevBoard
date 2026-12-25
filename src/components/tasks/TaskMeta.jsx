import { CalendarDays, FolderGit2 } from 'lucide-react'
import { PriorityBadge, StatusBadge } from '../ui/Badge.jsx'
import { formatDate } from '../../utils/dates.js'
import { isOverdue } from '../../utils/tasks.js'
import styles from './Tasks.module.css'

/** Badges + due date + project shared by list rows and board cards. */
export default function TaskMeta({ task, showStatus = false }) {
  const overdue = isOverdue(task)
  return (
    <div className={styles.meta}>
      <PriorityBadge priority={task.priority} />
      {showStatus && <StatusBadge status={task.status} />}
      {overdue && <span className="badge badge--danger">Overdue</span>}
      {task.dueDate && (
        <span className={styles.due}>
          <CalendarDays size={14} aria-hidden="true" />
          <span className="sr-only">Due </span>
          {formatDate(task.dueDate)}
        </span>
      )}
      {task.project && (
        <span className={styles.due}>
          <FolderGit2 size={14} aria-hidden="true" />
          <span className="sr-only">Project </span>
          {task.project}
        </span>
      )}
    </div>
  )
}
