import { PRIORITIES, STATUSES, BACKUP_VERSION } from './constants.js'
import { isValidISODate } from './dates.js'

const isTimestamp = (value) => typeof value === 'string' && !Number.isNaN(Date.parse(value))
const isOptionalDate = (value) => value === null || isValidISODate(value)

export function isValidTask(task) {
  return (
    Boolean(task) &&
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    task.title.trim() !== '' &&
    typeof task.description === 'string' &&
    typeof task.project === 'string' &&
    PRIORITIES.includes(task.priority) &&
    STATUSES.includes(task.status) &&
    isOptionalDate(task.dueDate) &&
    isTimestamp(task.createdAt) &&
    (task.completedAt === null || isTimestamp(task.completedAt))
  )
}

export function isValidGoal(goal) {
  return (
    Boolean(goal) &&
    typeof goal.id === 'string' &&
    typeof goal.title === 'string' &&
    goal.title.trim() !== '' &&
    isOptionalDate(goal.targetDate) &&
    Number.isFinite(goal.progress) &&
    goal.progress >= 0 &&
    goal.progress <= 100 &&
    typeof goal.completed === 'boolean' &&
    isTimestamp(goal.createdAt) &&
    (goal.completedAt === null || isTimestamp(goal.completedAt))
  )
}

export const isValidTaskList = (value) => Array.isArray(value) && value.every(isValidTask)
export const isValidGoalList = (value) => Array.isArray(value) && value.every(isValidGoal)

export const isValidSettings = (value) => Boolean(value) && typeof value.reduceMotion === 'boolean'

export const isValidGithubSummary = (value) =>
  value === null ||
  (Boolean(value) && typeof value.login === 'string' && Number.isFinite(value.publicRepos) && isTimestamp(value.fetchedAt))

/** Returns { tasks, goals } or throws an Error with a readable message. */
export function parseBackup(text) {
  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('This file is not valid JSON.')
  }
  if (!data || data.app !== 'devboard' || data.version !== BACKUP_VERSION) {
    throw new Error('This is not a DevBoard backup file (or it is from an unsupported version).')
  }
  if (!isValidTaskList(data.tasks) || !isValidGoalList(data.goals)) {
    throw new Error('The backup contains tasks or goals in an unexpected format.')
  }
  return { tasks: data.tasks, goals: data.goals }
}
