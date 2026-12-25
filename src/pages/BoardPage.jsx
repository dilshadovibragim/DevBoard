import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import TaskCard from '../components/tasks/TaskCard.jsx'
import { useTaskDialogs } from '../components/tasks/useTaskDialogs.jsx'
import { useTasks } from '../context/TasksContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { STATUSES } from '../utils/constants.js'
import { sortTasks } from '../utils/tasks.js'
import styles from './Page.module.css'

export default function BoardPage() {
  usePageTitle('Board')
  const { tasks, setTaskStatus } = useTasks()
  const { showToast } = useToast()
  const { dialogs, openCreate, openEdit, askDelete } = useTaskDialogs()
  const [draggingId, setDraggingId] = useState(null)
  const [overColumn, setOverColumn] = useState(null)

  const columns = useMemo(
    () => STATUSES.map((status) => ({ status, tasks: sortTasks(tasks.filter((t) => t.status === status), 'due-asc') })),
    [tasks],
  )

  const move = (task, status) => {
    if (task.status === status) return
    setTaskStatus(task.id, status)
    showToast(`Moved “${task.title}” to ${status}`)
  }

  const handleDrop = (event, status) => {
    event.preventDefault()
    setOverColumn(null)
    setDraggingId(null)
    const id = event.dataTransfer.getData('text/plain')
    const task = tasks.find((t) => t.id === id)
    if (task) move(task, status)
  }

  return (
    <>
      <PageHeader title="Board" subtitle="Drag cards between columns, or use the “Move to” menu on each card.">
        <button type="button" className="btn btn--primary" onClick={openCreate}>
          <Plus size={16} aria-hidden="true" /> New task
        </button>
      </PageHeader>

      <div className={styles.board}>
        {columns.map(({ status, tasks: columnTasks }) => (
          <section
            key={status}
            aria-labelledby={`col-${status}`}
            className={`${styles.column} ${overColumn === status ? styles.columnOver : ''}`}
            onDragOver={(event) => {
              event.preventDefault()
              event.dataTransfer.dropEffect = 'move'
              if (overColumn !== status) setOverColumn(status)
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOverColumn(null)
            }}
            onDrop={(event) => handleDrop(event, status)}
          >
            <div className={styles.columnHead}>
              <h2 id={`col-${status}`} className={styles.columnTitle}>{status}</h2>
              <span className="badge badge--neutral" aria-label={`${columnTasks.length} tasks`}>{columnTasks.length}</span>
            </div>
            {columnTasks.length === 0 ? (
              <p className={styles.columnEmpty}>{tasks.length === 0 ? 'No tasks yet' : 'Nothing here. Drop a card or use “Move to”.'}</p>
            ) : (
              <ul className={styles.cards}>
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    dragging={draggingId === task.id}
                    onDragStart={setDraggingId}
                    onDragEnd={() => { setDraggingId(null); setOverColumn(null) }}
                    onMove={move}
                    onEdit={openEdit}
                    onDelete={askDelete}
                  />
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      {dialogs}
    </>
  )
}
