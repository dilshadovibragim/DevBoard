import { todayISO } from './dates.js'

export const isOverdue = (task) =>
  task.status !== 'Done' && Boolean(task.dueDate) && task.dueDate < todayISO()

export const getProjects = (tasks) =>
  [...new Set(tasks.map((task) => task.project).filter(Boolean))].sort((a, b) => a.localeCompare(b))

/** Projects that still have unfinished tasks, with the number of open tasks. */
export function getActiveProjects(tasks) {
  const counts = new Map()
  tasks.forEach((task) => {
    if (task.project && task.status !== 'Done') {
      counts.set(task.project, (counts.get(task.project) ?? 0) + 1)
    }
  })
  return [...counts].map(([name, open]) => ({ name, open })).sort((a, b) => a.name.localeCompare(b.name))
}

export function filterTasks(tasks, { query = '', status = 'all', priority = 'all', project = 'all' }) {
  const needle = query.trim().toLowerCase()
  return tasks.filter(
    (task) =>
      (!needle || task.title.toLowerCase().includes(needle)) &&
      (status === 'all' || task.status === status) &&
      (priority === 'all' || task.priority === priority) &&
      (project === 'all' || task.project === project),
  )
}

export const SORT_OPTIONS = [
  { value: 'created-desc', label: 'Newest first' },
  { value: 'created-asc', label: 'Oldest first' },
  { value: 'due-asc', label: 'Due date (soonest)' },
  { value: 'due-desc', label: 'Due date (latest)' },
]

/** Tasks without a due date always go last when sorting by due date. */
export function sortTasks(tasks, sort) {
  const list = [...tasks]
  const byCreated = (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  const byDue = (direction) => (a, b) => {
    if (!a.dueDate && !b.dueDate) return byCreated(b, a)
    if (!a.dueDate) return 1
    if (!b.dueDate) return -1
    return direction * a.dueDate.localeCompare(b.dueDate)
  }
  switch (sort) {
    case 'created-asc':
      return list.sort(byCreated)
    case 'due-asc':
      return list.sort(byDue(1))
    case 'due-desc':
      return list.sort(byDue(-1))
    default:
      return list.sort((a, b) => byCreated(b, a))
  }
}
