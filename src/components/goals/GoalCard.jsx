import { Pencil, Trash2 } from 'lucide-react'
import { formatDate, relativeDay, todayISO } from '../../utils/dates.js'
import styles from './Goals.module.css'

export default function GoalCard({ goal, onToggle, onProgress, onEdit, onDelete }) {
  const overdue = !goal.completed && goal.targetDate && goal.targetDate < todayISO()
  return (
    <li className={`${styles.goal} ${goal.completed ? styles.goalDone : ''}`}>
      <div className={styles.head}>
        <input
          type="checkbox"
          className={styles.check}
          checked={goal.completed}
          onChange={() => onToggle(goal)}
          aria-label={`Mark “${goal.title}” as ${goal.completed ? 'not complete' : 'complete'}`}
        />
        <div>
          <p className={styles.title}>{goal.title}</p>
          <div className={styles.meta}>
            {goal.completed && <span className="badge badge--accent">Completed</span>}
            {overdue && <span className="badge badge--danger">Past target date</span>}
            {goal.targetDate ? (
              <span>Target: {formatDate(goal.targetDate)} · {relativeDay(goal.targetDate)}</span>
            ) : (
              <span>No target date</span>
            )}
          </div>
        </div>
        <div className={styles.actions}>
          <button type="button" className="icon-btn" onClick={() => onEdit(goal)} aria-label={`Edit “${goal.title}”`}>
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button type="button" className="icon-btn icon-btn--danger" onClick={() => onDelete(goal)} aria-label={`Delete “${goal.title}”`}>
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={styles.progress}>
        <div>
          <label htmlFor={`progress-${goal.id}`} className="sr-only">Progress for “{goal.title}” (set manually)</label>
          <input
            id={`progress-${goal.id}`}
            className={styles.range}
            type="range"
            min="0"
            max="100"
            step="5"
            value={goal.progress}
            onChange={(event) => onProgress(goal, Number(event.target.value))}
          />
        </div>
        <span className={styles.value}>{goal.progress}%</span>
      </div>
    </li>
  )
}
