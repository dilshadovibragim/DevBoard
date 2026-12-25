import { Pencil, Trash2 } from 'lucide-react'
import TaskMeta from './TaskMeta.jsx'
import { STATUSES } from '../../utils/constants.js'
import { isOverdue } from '../../utils/tasks.js'
import styles from './Tasks.module.css'

/** Board card. Draggable with a mouse; the "Move to" select is the keyboard/touch alternative. */
export default function TaskCard({ task, dragging, onDragStart, onDragEnd, onMove, onEdit, onDelete }) {
  return (
    <li
      className={`${styles.card} ${dragging ? styles.dragging : ''} ${isOverdue(task) ? styles.cardOverdue : ''}`}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', task.id)
        event.dataTransfer.effectAllowed = 'move'
        onDragStart(task.id)
      }}
      onDragEnd={onDragEnd}
    >
      <p className={styles.cardTitle}>{task.title}</p>
      <TaskMeta task={task} />
      <div className={styles.cardFoot}>
        <div>
          <label htmlFor={`move-${task.id}`} className="sr-only">Move “{task.title}” to</label>
          <select id={`move-${task.id}`} className={`input ${styles.move}`} value={task.status} onChange={(event) => onMove(task, event.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s === task.status ? s : `Move to ${s}`}</option>)}
          </select>
        </div>
        <div className={styles.actions}>
          <button type="button" className="icon-btn" onClick={() => onEdit(task)} aria-label={`Edit “${task.title}”`}>
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button type="button" className="icon-btn icon-btn--danger" onClick={() => onDelete(task)} aria-label={`Delete “${task.title}”`}>
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  )
}
