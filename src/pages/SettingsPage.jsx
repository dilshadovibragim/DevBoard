import { useMemo, useRef, useState } from 'react'
import { Download, Upload } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx'
import { useSettings } from '../context/SettingsContext.jsx'
import { useTasks } from '../context/TasksContext.jsx'
import { useGoals } from '../context/GoalsContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { BACKUP_VERSION, STORAGE_KEYS } from '../utils/constants.js'
import { toISODate } from '../utils/dates.js'
import { createSampleData } from '../utils/sampleData.js'
import { parseBackup } from '../utils/validators.js'
import styles from './Page.module.css'

export default function SettingsPage() {
  usePageTitle('Settings')
  const { settings, setReduceMotion } = useSettings()
  const { tasks, replaceTasks } = useTasks()
  const { goals, replaceGoals } = useGoals()
  const { showToast } = useToast()
  const fileRef = useRef(null)
  const [message, setMessage] = useState(null)
  const [pending, setPending] = useState(null) // { kind: 'import' | 'clear' | 'sample', payload? }

  const storageSize = useMemo(() => {
    try {
      const bytes = [STORAGE_KEYS.tasks, STORAGE_KEYS.goals].reduce((sum, key) => sum + (localStorage.getItem(key)?.length ?? 0), 0)
      return bytes < 1024 ? `${bytes} bytes` : `${(bytes / 1024).toFixed(1)} KB`
    } catch {
      return 'unknown'
    }
  }, [tasks, goals])

  const exportData = () => {
    const backup = { app: 'devboard', version: BACKUP_VERSION, exportedAt: new Date().toISOString(), tasks, goals }
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `devboard-backup-${toISODate()}.json`
    link.click()
    URL.revokeObjectURL(url)
    setMessage({ type: 'ok', text: 'Backup downloaded.' })
  }

  const handleFile = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const parsed = parseBackup(await file.text())
      setMessage(null)
      setPending({ kind: 'import', payload: parsed })
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    }
  }

  const confirm = () => {
    if (pending.kind === 'import') {
      replaceTasks(pending.payload.tasks)
      replaceGoals(pending.payload.goals)
      setMessage({ type: 'ok', text: `Imported ${pending.payload.tasks.length} tasks and ${pending.payload.goals.length} goals.` })
    } else if (pending.kind === 'clear') {
      replaceTasks([])
      replaceGoals([])
      try {
        localStorage.removeItem(STORAGE_KEYS.github)
      } catch { /* ignore */ }
      setMessage({ type: 'ok', text: 'All local DevBoard data was deleted. Reload to also reset the GitHub summary on the dashboard.' })
    } else if (pending.kind === 'sample') {
      const sample = createSampleData()
      replaceTasks([...sample.tasks, ...tasks])
      replaceGoals([...sample.goals, ...goals])
      showToast('Sample data added')
      setMessage({ type: 'ok', text: 'Sample tasks and a goal were added. Delete them any time.' })
    }
    setPending(null)
  }

  const dialog = {
    import: { title: 'Replace your data?', text: 'Importing replaces all current tasks and goals with the contents of the file.', label: 'Replace data' },
    clear: { title: 'Delete all data?', text: 'All tasks and goals stored in this browser will be permanently deleted. Export a backup first if you might need them.', label: 'Delete everything' },
    sample: { title: 'Add sample data?', text: 'This adds a few example tasks and one goal to your existing data so you can try the app.', label: 'Add sample data' },
  }[pending?.kind ?? 'clear']

  return (
    <>
      <PageHeader title="Settings" subtitle="Preferences and local data management." />

      <div className={styles.stack}>
        <section className="card" aria-labelledby="prefs">
          <h2 id="prefs" className="card__title">Preferences</h2>
          <div className={styles.settingsRow}>
            <div className={styles.settingsText}>
              <label htmlFor="reduce-motion" className={styles.settingsLabel}>Reduce motion</label>
              <p className={styles.settingsHelp}>Turns off DevBoard animations. It also follows your system setting automatically.</p>
            </div>
            <input id="reduce-motion" type="checkbox" className={styles.toggle} checked={settings.reduceMotion} onChange={(e) => setReduceMotion(e.target.checked)} />
          </div>
        </section>

        <section className="card" aria-labelledby="data">
          <h2 id="data" className="card__title">Your data</h2>
          <p className="notice" style={{ marginBottom: 16 }}>
            DevBoard stores everything in this browser’s LocalStorage. It is not a cloud database, it is not encrypted, it is
            not shared between devices, and clearing site data deletes it. Export a backup to keep a copy.
          </p>
          <div className={styles.settingsRow}>
            <div className={styles.settingsText}>
              <p className={styles.settingsLabel}>Stored data</p>
              <p className={styles.settingsHelp}>{tasks.length} tasks · {goals.length} goals · about {storageSize}</p>
            </div>
          </div>
          <div className={styles.settingsRow}>
            <div className={styles.settingsText}>
              <p className={styles.settingsLabel}>Backup</p>
              <p className={styles.settingsHelp}>Download your tasks and goals as a JSON file, or restore them from one.</p>
            </div>
            <div className={styles.buttonRow}>
              <button type="button" className="btn" onClick={exportData}><Download size={16} aria-hidden="true" /> Export JSON</button>
              <button type="button" className="btn" onClick={() => fileRef.current?.click()}><Upload size={16} aria-hidden="true" /> Import JSON</button>
              <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} aria-label="Choose a DevBoard backup file" onChange={handleFile} />
            </div>
          </div>
          <div className={styles.settingsRow}>
            <div className={styles.settingsText}>
              <p className={styles.settingsLabel}>Sample data</p>
              <p className={styles.settingsHelp}>Add a few example tasks to try the board and agenda. Nothing is added automatically.</p>
            </div>
            <button type="button" className="btn" onClick={() => setPending({ kind: 'sample' })}>Add sample data</button>
          </div>
          <div className={styles.settingsRow}>
            <div className={styles.settingsText}>
              <p className={styles.settingsLabel}>Delete all data</p>
              <p className={styles.settingsHelp}>Removes every task and goal from this browser.</p>
            </div>
            <button type="button" className="btn btn--danger" onClick={() => setPending({ kind: 'clear' })} disabled={!tasks.length && !goals.length}>Delete all</button>
          </div>
          {message && (
            <p role="status" className={`${styles.message} ${message.type === 'error' ? styles.messageError : styles.messageOk}`}>{message.text}</p>
          )}
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(pending)}
        title={dialog.title}
        message={dialog.text}
        confirmLabel={dialog.label}
        onConfirm={confirm}
        onCancel={() => setPending(null)}
      />
    </>
  )
}
