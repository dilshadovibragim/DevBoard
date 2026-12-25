import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'

const DashboardPage = lazy(() => import('../pages/DashboardPage.jsx'))
const TasksPage = lazy(() => import('../pages/TasksPage.jsx'))
const BoardPage = lazy(() => import('../pages/BoardPage.jsx'))
const GitHubPage = lazy(() => import('../pages/GitHubPage.jsx'))
const GoalsPage = lazy(() => import('../pages/GoalsPage.jsx'))
const AgendaPage = lazy(() => import('../pages/AgendaPage.jsx'))
const SettingsPage = lazy(() => import('../pages/SettingsPage.jsx'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<p className="sr-only" role="status">Loading page…</p>}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="board" element={<BoardPage />} />
            <Route path="github" element={<GitHubPage />} />
            <Route path="goals" element={<GoalsPage />} />
            <Route path="agenda" element={<AgendaPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
