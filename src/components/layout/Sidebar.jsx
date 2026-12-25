import { NavLink } from 'react-router-dom'
import { CalendarDays, Columns3, Github, LayoutDashboard, ListChecks, Settings, Target } from 'lucide-react'
import styles from './Sidebar.module.css'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/tasks', label: 'Tasks', icon: ListChecks },
  { to: '/board', label: 'Board', icon: Columns3 },
  { to: '/agenda', label: 'Agenda', icon: CalendarDays },
  { to: '/goals', label: 'Goals', icon: Target },
  { to: '/github', label: 'GitHub', icon: Github },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <NavLink to="/" className={styles.brand} aria-label="DevBoard home">
        <span className={styles.logo} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
            <path d="M6 5h5a7 7 0 010 14H6z" />
          </svg>
        </span>
        <span>DevBoard</span>
      </NavLink>
      <nav aria-label="Main">
        <ul className={styles.list}>
          {links.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
                <Icon size={18} aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <p className={styles.note}>Data is stored only in this browser.</p>
    </aside>
  )
}
