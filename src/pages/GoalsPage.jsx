import { useState } from 'react'
import { Plus, Target } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import Modal from '../components/ui/Modal.jsx'
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx'
import GoalForm from '../components/goals/GoalForm.jsx'
import GoalCard from '../components/goals/GoalCard.jsx'
import { useGoals } from '../context/GoalsContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import styles from '../components/goals/Goals.module.css'

export default function GoalsPage() {
  usePageTitle('Goals')
  const { goals, addGoal, updateGoal, toggleGoal, deleteGoal } = useGoals()
  const { showToast } = useToast()
  const [editor, setEditor] = useState({ open: false, goal: null })
  const [toDelete, setToDelete] = useState(null)

  const close = () => setEditor((e) => ({ ...e, open: false }))
  const submit = (data) => {
    if (editor.goal) {
      updateGoal(editor.goal.id, data)
      showToast('Goal updated')
    } else {
      addGoal(data)
      showToast('Goal added')
    }
    close()
  }
  const confirmDelete = () => {
    deleteGoal(toDelete.id)
    showToast(`Deleted “${toDelete.title}”`)
    setToDelete(null)
  }

  const active = goals.filter((g) => !g.completed)
  const completed = goals.filter((g) => g.completed)

  return (
    <>
      <PageHeader title="Developer goals" subtitle="Progress is set by you. DevBoard does not measure it automatically.">
        <button type="button" className="btn btn--primary" onClick={() => setEditor({ open: true, goal: null })}>
          <Plus size={16} aria-hidden="true" /> New goal
        </button>
      </PageHeader>

      {goals.length === 0 ? (
        <EmptyState
          icon={Target}
          title="No goals yet"
          action={<button type="button" className="btn btn--primary" onClick={() => setEditor({ open: true, goal: null })}>Add your first goal</button>}
        >
          Try “Finish a React project”, “Practice JavaScript daily” or “Publish three GitHub repositories”.
        </EmptyState>
      ) : (
        <>
          {[['In progress', active], ['Completed', completed]].map(([label, list]) =>
            list.length === 0 ? null : (
              <section key={label} style={{ marginBottom: 24 }} aria-label={label}>
                <h2 style={{ fontSize: '1rem', marginBottom: 12 }}>{label} <span className="muted">({list.length})</span></h2>
                <ul className={styles.list}>
                  {list.map((goal) => (
                    <GoalCard
                      key={goal.id}
                      goal={goal}
                      onToggle={(g) => toggleGoal(g.id)}
                      onProgress={(g, progress) => updateGoal(g.id, { progress })}
                      onEdit={(g) => setEditor({ open: true, goal: g })}
                      onDelete={setToDelete}
                    />
                  ))}
                </ul>
              </section>
            ),
          )}
        </>
      )}

      <Modal open={editor.open} onClose={close} title={editor.goal ? 'Edit goal' : 'New goal'}>
        <GoalForm goal={editor.goal} onSubmit={submit} onCancel={close} />
      </Modal>
      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this goal?"
        message={toDelete ? `“${toDelete.title}” will be permanently removed from this browser.` : ''}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  )
}
