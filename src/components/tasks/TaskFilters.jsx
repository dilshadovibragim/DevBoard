import { Search } from 'lucide-react'
import { PRIORITIES, STATUSES } from '../../utils/constants.js'
import { SORT_OPTIONS } from '../../utils/tasks.js'
import styles from './Tasks.module.css'

export default function TaskFilters({ filters, project, projects, onChange, onProjectChange }) {
  const set = (event) => onChange({ [event.target.name]: event.target.value })
  return (
    <form className={styles.filters} role="search" aria-label="Filter tasks" onSubmit={(event) => event.preventDefault()}>
      <div className={styles.searchWrap}>
        <label htmlFor="task-search" className="sr-only">Search tasks by title</label>
        <Search size={16} aria-hidden="true" />
        <input id="task-search" type="search" name="query" className={`input ${styles.search}`} placeholder="Search by title…" value={filters.query} onChange={set} />
      </div>
      <div>
        <label htmlFor="filter-status" className="sr-only">Filter by status</label>
        <select id="filter-status" name="status" className="input" value={filters.status} onChange={set}>
          <option value="all">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="filter-priority" className="sr-only">Filter by priority</label>
        <select id="filter-priority" name="priority" className="input" value={filters.priority} onChange={set}>
          <option value="all">All priorities</option>
          {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="filter-project" className="sr-only">Filter by project</label>
        <select id="filter-project" className="input" value={project} onChange={(event) => onProjectChange(event.target.value)}>
          <option value="all">All projects</option>
          {projects.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="sort-tasks" className="sr-only">Sort tasks</label>
        <select id="sort-tasks" name="sort" className="input" value={filters.sort} onChange={set}>
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
    </form>
  )
}
