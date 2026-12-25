import { lazy, Suspense, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, CheckCircle2, FolderGit2, Github, Plus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import AgendaList, { taskToAgendaItem } from '../components/dashboard/AgendaList.jsx'
import ActivityFeed from '../components/dashboard/ActivityFeed.jsx'
import { useTaskDialogs } from '../components/tasks/useTaskDialogs.jsx'
import { useTasks } from '../context/TasksContext.jsx'
import { useGoals } from '../context/GoalsContext.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { STORAGE_KEYS } from '../utils/constants.js'
import { buildActivity } from '../utils/activity.js'
import { buildAgenda } from '../utils/agenda.js'
import { buildProductivityData } from '../utils/chart.js'
import { dateFromTimestamp, formatDate, formatLongDate, formatRelativeTime } from '../utils/dates.js'
import { getActiveProjects } from '../utils/tasks.js'
import { isValidGithubSummary } from '../utils/validators.js'
import styles from './Page.module.css'
import dash from '../components/dashboard/Dashboard.module.css'

const ProductivityChart = lazy(() => import('../components/dashboard/ProductivityChart.jsx'))

export default function DashboardPage() {
  usePageTitle('Dashboard')
  const { tasks } = useTasks()
  const { goals } = useGoals()
  const { dialogs, openCreate } = useTaskDialogs()
  const [github] = useLocalStorage(STORAGE_KEYS.github, null, isValidGithubSummary)

  const agenda = useMemo(() => buildAgenda(tasks, goals), [tasks, goals])
  const projects = useMemo(() => getActiveProjects(tasks), [tasks])
  const activity = useMemo(() => buildActivity(tasks, goals), [tasks, goals])
  const chartData = useMemo(() => buildProductivityData(tasks, 7), [tasks])
  const completedCount = tasks.filter((task) => task.status === 'Done').length

  return (
    <>
      <PageHeader title="Welcome back" subtitle={formatLongDate()}>
        <button type="button" className="btn btn--primary" onClick={openCreate}>
          <Plus size={16} aria-hidden="true" /> New task
        </button>
        <Link to="/board" className="btn">Open board</Link>
        <Link to="/github" className="btn">Search GitHub</Link>
      </PageHeader>

      <section className={styles.stats} aria-label="Overview">
        <StatCard index={0} icon={CalendarCheck} label="Due today" value={agenda.today.length} hint={agenda.overdue.length ? `${agenda.overdue.length} overdue` : 'Nothing overdue'} />
        <StatCard index={1} icon={CheckCircle2} label="Completed" value={completedCount} hint={`of ${tasks.length} task${tasks.length === 1 ? '' : 's'}`} />
        <StatCard index={2} icon={FolderGit2} label="Active projects" value={projects.length} hint="Projects with open tasks" />
        <StatCard
          index={3}
          icon={Github}
          label="GitHub public repos"
          value={github ? github.publicRepos : '—'}
          hint={github ? `@${github.login} · from GitHub API ${formatRelativeTime(github.fetchedAt)}` : 'No profile looked up yet'}
        />
      </section>

      <div className={styles.grid2}>
        <section className="card" aria-labelledby="chart-title">
          <h2 id="chart-title" className="card__title">Productivity · last 7 days</h2>
          <Suspense fallback={<div className={dash.chartEmpty}>Loading chart…</div>}>
            <ProductivityChart data={chartData} />
          </Suspense>
          <p className="muted" style={{ marginTop: 10, fontSize: '0.78rem' }}>Based on creation and completion times saved on your tasks.</p>
        </section>

        <section className="card" aria-labelledby="activity-title">
          <h2 id="activity-title" className="card__title">Recent activity</h2>
          <ActivityFeed items={activity} />
        </section>
      </div>

      <div className={styles.grid3}>
        <section className="card" aria-labelledby="today-title">
          <h2 id="today-title" className="card__title">
            Due today <Link to="/agenda">Full agenda</Link>
          </h2>
          <AgendaList items={agenda.today.map((task) => taskToAgendaItem(task))} emptyText="Nothing is due today." />
          {agenda.overdue.length > 0 && (
            <p style={{ marginTop: 12, fontSize: '0.85rem', color: 'var(--danger)' }}>
              {agenda.overdue.length} overdue task{agenda.overdue.length === 1 ? '' : 's'}. <Link to="/agenda">Review</Link>
            </p>
          )}
        </section>

        <section className="card" aria-labelledby="projects-title">
          <h2 id="projects-title" className="card__title">Active projects</h2>
          {projects.length === 0 ? (
            <EmptyState title="No active projects">Give a task a project name and it will be listed here.</EmptyState>
          ) : (
            <ul className={dash.projectList}>
              {projects.map((project) => (
                <li key={project.name}>
                  <Link className={dash.projectLink} to={`/tasks?project=${encodeURIComponent(project.name)}`}>
                    <span>{project.name}</span>
                    <span className="badge badge--neutral">{project.open} open</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card" aria-labelledby="gh-title">
          <h2 id="gh-title" className="card__title">GitHub summary <Link to="/github">Explore</Link></h2>
          {github ? (
            <>
              <div className={dash.ghHead}>
                <strong>@{github.login}</strong>
                <span className="badge badge--info">GitHub API</span>
              </div>
              <div className={dash.ghGrid}>
                <div><p className={dash.ghNum}>{github.publicRepos}</p><p className={dash.ghLabel}>Repos</p></div>
                <div><p className={dash.ghNum}>{github.followers}</p><p className={dash.ghLabel}>Followers</p></div>
                <div><p className={dash.ghNum}>{github.following}</p><p className={dash.ghLabel}>Following</p></div>
              </div>
              <p className="muted" style={{ fontSize: '0.78rem' }}>
                Fetched {formatDate(dateFromTimestamp(github.fetchedAt))}. It may be out of date. Search again for fresh numbers.
              </p>
            </>
          ) : (
            <EmptyState title="No profile yet">Search for a public GitHub username to see a summary here.</EmptyState>
          )}
        </section>
      </div>
      {dialogs}
    </>
  )
}
