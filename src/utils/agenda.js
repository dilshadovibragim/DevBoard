import { todayISO } from './dates.js'

/** Splits saved tasks and goals into agenda sections using their real dates. */
export function buildAgenda(tasks, goals) {
  const today = todayISO()
  const open = tasks.filter((task) => task.status !== 'Done' && task.dueDate)
  const byDate = (a, b) => a.dueDate.localeCompare(b.dueDate)

  return {
    overdue: open.filter((task) => task.dueDate < today).sort(byDate),
    today: open.filter((task) => task.dueDate === today),
    upcoming: open.filter((task) => task.dueDate > today).sort(byDate),
    completed: tasks
      .filter((task) => task.completedAt)
      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
      .slice(0, 8),
    goals: goals
      .filter((goal) => !goal.completed && goal.targetDate)
      .sort((a, b) => a.targetDate.localeCompare(b.targetDate)),
  }
}
