import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ListChecks, Plus, SearchX } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import TaskFilters from '../components/tasks/TaskFilters.jsx'
import TaskRow from '../components/tasks/TaskRow.jsx'
import { useTaskDialogs } from '../components/tasks/useTaskDialogs.jsx'
import { useTasks } from '../context/TasksContext.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { filterTasks, getProjects, sortTasks } from '../utils/tasks.js'
import styles from '../components/tasks/Tasks.module.css'

const DEFAULT_FILTERS = { query: '', status: 'all', priority: 'all', sort: 'created-desc' }

export default function TasksPage() {
  usePageTitle('Tasks')
  const { tasks, setTaskStatus } = useTasks()
  const { dialogs, openCreate, openEdit, askDelete } = useTaskDialogs()
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  const project = searchParams.get('project') ?? 'all'
  const projects = useMemo(() => {
    const list = getProjects(tasks)
    return project !== 'all' && !list.includes(project) ? [...list, project] : list
  }, [tasks, project])

  const visible = useMemo(
    () => sortTasks(filterTasks(tasks, { ...filters, project }), filters.sort),
    [tasks, filters, project],
  )

  const setProject = (value) => setSearchParams(value === 'all' ? {} : { project: value })
  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS)
    setSearchParams({})
  }
  const toggle = (task) => setTaskStatus(task.id, task.status === 'Done' ? 'Todo' : 'Done')

  return (
    <>
      <PageHeader title="Tasks" subtitle="Everything you need to ship, saved in this browser.">
        <button type="button" className="btn btn--primary" onClick={openCreate}>
          <Plus size={16} aria-hidden="true" /> New task
        </button>
      </PageHeader>

      {tasks.length === 0 ? (
        <EmptyState
          icon={ListChecks}
          title="No tasks yet"
          action={<button type="button" className="btn btn--primary" onClick={openCreate}>Create your first task</button>}
        >
          Add a task with a priority, due date and project. It will also appear on the board and dashboard.
        </EmptyState>
      ) : (
        <>
          <TaskFilters filters={filters} project={project} projects={projects} onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))} onProjectChange={setProject} />
          <p className={styles.count} role="status">
            Showing {visible.length} of {tasks.length} task{tasks.length === 1 ? '' : 's'}
          </p>
          {visible.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No tasks match your filters"
              action={<button type="button" className="btn" onClick={clearFilters}>Clear filters</button>}
            >
              Try a different search term or remove a filter.
            </EmptyState>
          ) : (
            <ul className={styles.list}>
              {visible.map((task) => (
                <TaskRow key={task.id} task={task} onToggle={toggle} onEdit={openEdit} onDelete={askDelete} />
              ))}
            </ul>
          )}
        </>
      )}
      {dialogs}
    </>
  )
}
