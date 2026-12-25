import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { STORAGE_KEYS } from '../utils/constants.js'
import { createId } from '../utils/id.js'
import { isValidTaskList } from '../utils/validators.js'

const TasksContext = createContext(null)

/** Moving a task to Done records when it was completed; moving it out clears that. */
function applyStatus(task, status) {
  if (status === task.status) return task
  return { ...task, status, completedAt: status === 'Done' ? new Date().toISOString() : null }
}

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEYS.tasks, [], isValidTaskList)

  const addTask = useCallback(
    (data) => {
      const now = new Date().toISOString()
      const status = data.status ?? 'Todo'
      const task = {
        id: createId(),
        title: data.title,
        description: data.description ?? '',
        priority: data.priority ?? 'Medium',
        status,
        dueDate: data.dueDate || null,
        project: data.project ?? '',
        createdAt: now,
        completedAt: status === 'Done' ? now : null,
      }
      setTasks((previous) => [task, ...previous])
      return task
    },
    [setTasks],
  )

  const updateTask = useCallback(
    (id, changes) => {
      setTasks((previous) =>
        previous.map((task) => {
          if (task.id !== id) return task
          const { status, ...rest } = changes
          const next = { ...task, ...rest }
          return status ? applyStatus(next, status) : next
        }),
      )
    },
    [setTasks],
  )

  const setTaskStatus = useCallback((id, status) => updateTask(id, { status }), [updateTask])
  const deleteTask = useCallback((id) => setTasks((previous) => previous.filter((task) => task.id !== id)), [setTasks])
  const replaceTasks = useCallback((list) => setTasks(list), [setTasks])

  const value = useMemo(
    () => ({ tasks, addTask, updateTask, setTaskStatus, deleteTask, replaceTasks }),
    [tasks, addTask, updateTask, setTaskStatus, deleteTask, replaceTasks],
  )
  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
}

export function useTasks() {
  const context = useContext(TasksContext)
  if (!context) throw new Error('useTasks must be used inside TasksProvider')
  return context
}
