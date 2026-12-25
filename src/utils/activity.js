/** Recent activity derived only from timestamps stored on tasks and goals. */
export function buildActivity(tasks, goals, limit = 6) {
  const items = []
  tasks.forEach((task) => {
    items.push({ id: `task-created-${task.id}`, text: `Created task “${task.title}”`, at: task.createdAt })
    if (task.completedAt) {
      items.push({ id: `task-done-${task.id}`, text: `Completed task “${task.title}”`, at: task.completedAt, done: true })
    }
  })
  goals.forEach((goal) => {
    items.push({ id: `goal-created-${goal.id}`, text: `Added goal “${goal.title}”`, at: goal.createdAt })
    if (goal.completedAt) {
      items.push({ id: `goal-done-${goal.id}`, text: `Completed goal “${goal.title}”`, at: goal.completedAt, done: true })
    }
  })
  return items.sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, limit)
}
