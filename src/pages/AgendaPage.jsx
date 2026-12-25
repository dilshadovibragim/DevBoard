import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader.jsx'
import AgendaList, { taskToAgendaItem } from '../components/dashboard/AgendaList.jsx'
import { useTasks } from '../context/TasksContext.jsx'
import { useGoals } from '../context/GoalsContext.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { buildAgenda } from '../utils/agenda.js'
import { dateFromTimestamp, formatRelativeTime, todayISO } from '../utils/dates.js'
import styles from './Page.module.css'
import dash from '../components/dashboard/Dashboard.module.css'

function Section({ title, count, children }) {
  return (
    <section className={styles.section} aria-label={title}>
      <h2 className={styles.sectionTitle}>
        {title} {count != null && <span className="badge badge--neutral">{count}</span>}
      </h2>
      {children}
    </section>
  )
}

export default function AgendaPage() {
  usePageTitle('Agenda')
  const { tasks } = useTasks()
  const { goals } = useGoals()
  const agenda = useMemo(() => buildAgenda(tasks, goals), [tasks, goals])
  const today = todayISO()

  const nothingScheduled = !agenda.overdue.length && !agenda.today.length && !agenda.upcoming.length && !agenda.goals.length

  return (
    <>
      <PageHeader title="Agenda" subtitle="Deadlines from your saved tasks and goals, in date order." />

      {nothingScheduled && (
        <p className="notice" style={{ marginBottom: 24 }}>
          Nothing is scheduled. Add a due date to a <Link to="/tasks">task</Link> or a target date to a <Link to="/goals">goal</Link>.
        </p>
      )}

      {agenda.overdue.length > 0 && (
        <Section title="Overdue" count={agenda.overdue.length}>
          <AgendaList items={agenda.overdue.map((t) => taskToAgendaItem(t, true))} emptyText="" />
        </Section>
      )}
      <Section title="Due today" count={agenda.today.length}>
        <AgendaList items={agenda.today.map((t) => taskToAgendaItem(t))} emptyText="Nothing is due today." />
      </Section>
      <Section title="Upcoming deadlines" count={agenda.upcoming.length}>
        <AgendaList items={agenda.upcoming.map((t) => taskToAgendaItem(t))} emptyText="No upcoming task deadlines." />
      </Section>
      <Section title="Goals with target dates" count={agenda.goals.length}>
        <AgendaList
          items={agenda.goals.map((g) => ({ id: g.id, title: g.title, date: g.targetDate, overdue: g.targetDate < today }))}
          emptyText="No open goals have a target date."
        />
      </Section>
      <Section title="Recently completed" count={agenda.completed.length}>
        {agenda.completed.length === 0 ? (
          <p className={dash.agendaEmpty}>No tasks have been completed yet.</p>
        ) : (
          <ul className={dash.agenda}>
            {agenda.completed.map((task) => (
              <li key={task.id} className={dash.agendaItem}>
                <span className={dash.agendaTitle}>{task.title}</span>
                <span className={dash.agendaMeta}>
                  <span className="badge badge--accent">Done</span>
                  <time dateTime={task.completedAt} title={dateFromTimestamp(task.completedAt)}>{formatRelativeTime(task.completedAt)}</time>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  )
}
