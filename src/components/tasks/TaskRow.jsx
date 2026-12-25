import { motion } from 'framer-motion'
import { Pencil, Trash2 } from 'lucide-react'
import TaskMeta from './TaskMeta.jsx'
import { isOverdue } from '../../utils/tasks.js'
import styles from './Tasks.module.css'

export default function TaskRow({ task, onToggle, onEdit, onDelete }) {
  const done = task.status === 'Done'
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`${styles.row} ${done ? styles.done : ''} ${isOverdue(task) ? styles.rowOverdue : ''}`}
    >
      <input
        type="checkbox"
        className={styles.check}
        checked={done}
        onChange={() => onToggle(task)}
        aria-label={`Mark “${task.title}” as ${done ? 'not done' : 'done'}`}
      />
      <div className={styles.main}>
        <p className={styles.title}>{task.title}</p>
        {task.description && <p className={styles.desc}>{task.description}</p>}
        <TaskMeta task={task} showStatus />
      </div>
      <div className={styles.actions}>
        <button type="button" className="icon-btn" onClick={() => onEdit(task)} aria-label={`Edit “${task.title}”`}>
          <Pencil size={16} aria-hidden="true" />
        </button>
        <button type="button" className="icon-btn icon-btn--danger" onClick={() => onDelete(task)} aria-label={`Delete “${task.title}”`}>
          <Trash2 size={16} aria-hidden="true" />
        </button>
      </div>
    </motion.li>
  )
}
