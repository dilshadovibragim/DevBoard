import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import styles from './AppLayout.module.css'

export default function AppLayout() {
  return (
    <div className={styles.shell}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Sidebar />
      <main id="main" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}
