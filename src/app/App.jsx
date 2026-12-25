import { MotionConfig } from 'framer-motion'
import { SettingsProvider, useSettings } from '../context/SettingsContext.jsx'
import { ToastProvider } from '../context/ToastContext.jsx'
import { TasksProvider } from '../context/TasksContext.jsx'
import { GoalsProvider } from '../context/GoalsContext.jsx'
import AppRoutes from './router.jsx'

function Motion({ children }) {
  const { settings } = useSettings()
  // "user" follows the OS reduced-motion setting; the Settings toggle can force it on.
  return <MotionConfig reducedMotion={settings.reduceMotion ? 'always' : 'user'}>{children}</MotionConfig>
}

export default function App() {
  return (
    <SettingsProvider>
      <Motion>
        <ToastProvider>
          <TasksProvider>
            <GoalsProvider>
              <AppRoutes />
            </GoalsProvider>
          </TasksProvider>
        </ToastProvider>
      </Motion>
    </SettingsProvider>
  )
}
