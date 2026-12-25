import { createId } from './id.js'
import { toISODate } from './dates.js'

const daysFromNow = (offset) => {
  const now = new Date()
  return toISODate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset))
}

/** Optional starter content. Only added when the user clicks the button in Settings. */
export function createSampleData() {
  const now = new Date()
  const stamp = (hoursAgo) => new Date(now.getTime() - hoursAgo * 3_600_000).toISOString()
  const task = (title, extra) => ({
    id: createId(),
    title,
    description: '',
    priority: 'Medium',
    status: 'Todo',
    dueDate: null,
    project: '',
    createdAt: stamp(30),
    completedAt: null,
    ...extra,
  })
  return {
    tasks: [
      task('Set up the project repository', { status: 'Done', project: 'Portfolio', createdAt: stamp(72), completedAt: stamp(48), priority: 'High' }),
      task('Build the landing page', { status: 'In Progress', project: 'Portfolio', dueDate: daysFromNow(2), priority: 'High' }),
      task('Write the README', { project: 'Portfolio', dueDate: daysFromNow(0) }),
      task('Review pull request feedback', { project: 'Open source', dueDate: daysFromNow(-1), priority: 'Low' }),
      task('Practice array methods', { project: 'Learning', dueDate: daysFromNow(5), description: 'map, filter, reduce' }),
    ],
    goals: [
      {
        id: createId(),
        title: 'Finish a React project',
        targetDate: daysFromNow(21),
        progress: 40,
        completed: false,
        createdAt: stamp(96),
        completedAt: null,
      },
    ],
  }
}
