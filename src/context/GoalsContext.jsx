import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { STORAGE_KEYS } from '../utils/constants.js'
import { createId } from '../utils/id.js'
import { isValidGoalList } from '../utils/validators.js'

const GoalsContext = createContext(null)

export function GoalsProvider({ children }) {
  const [goals, setGoals] = useLocalStorage(STORAGE_KEYS.goals, [], isValidGoalList)

  const addGoal = useCallback(
    ({ title, targetDate }) => {
      const goal = {
        id: createId(),
        title,
        targetDate: targetDate || null,
        progress: 0,
        completed: false,
        createdAt: new Date().toISOString(),
        completedAt: null,
      }
      setGoals((previous) => [goal, ...previous])
    },
    [setGoals],
  )

  const updateGoal = useCallback(
    (id, changes) => setGoals((previous) => previous.map((goal) => (goal.id === id ? { ...goal, ...changes } : goal))),
    [setGoals],
  )

  /** Completing a goal sets progress to 100%; un-completing keeps the progress value. */
  const toggleGoal = useCallback(
    (id) =>
      setGoals((previous) =>
        previous.map((goal) => {
          if (goal.id !== id) return goal
          return goal.completed
            ? { ...goal, completed: false, completedAt: null }
            : { ...goal, completed: true, progress: 100, completedAt: new Date().toISOString() }
        }),
      ),
    [setGoals],
  )

  const deleteGoal = useCallback((id) => setGoals((previous) => previous.filter((goal) => goal.id !== id)), [setGoals])
  const replaceGoals = useCallback((list) => setGoals(list), [setGoals])

  const value = useMemo(
    () => ({ goals, addGoal, updateGoal, toggleGoal, deleteGoal, replaceGoals }),
    [goals, addGoal, updateGoal, toggleGoal, deleteGoal, replaceGoals],
  )
  return <GoalsContext.Provider value={value}>{children}</GoalsContext.Provider>
}

export function useGoals() {
  const context = useContext(GoalsContext)
  if (!context) throw new Error('useGoals must be used inside GoalsProvider')
  return context
}
