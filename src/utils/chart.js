import { dateFromTimestamp, formatDayLabel, lastNDays } from './dates.js'

/** Tasks created and completed per day, from timestamps saved on the tasks. */
export function buildProductivityData(tasks, days = 7) {
  const range = lastNDays(days)
  const created = Object.fromEntries(range.map((date) => [date, 0]))
  const completed = { ...created }
  tasks.forEach((task) => {
    const createdDay = dateFromTimestamp(task.createdAt)
    if (createdDay in created) created[createdDay] += 1
    if (task.completedAt) {
      const doneDay = dateFromTimestamp(task.completedAt)
      if (doneDay in completed) completed[doneDay] += 1
    }
  })
  return range.map((date) => ({
    date,
    label: formatDayLabel(date),
    Created: created[date],
    Completed: completed[date],
  }))
}
