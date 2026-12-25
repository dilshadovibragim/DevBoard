import { useMemo, useState } from 'react'
import Modal from '../ui/Modal.jsx'
import ConfirmDialog from '../ui/ConfirmDialog.jsx'
import TaskForm from './TaskForm.jsx'
import { useTasks } from '../../context/TasksContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { getProjects } from '../../utils/tasks.js'

/**
 * Create / edit / delete flow shared by the dashboard, task list and board.
 * Render `dialogs` once in the page and call openCreate / openEdit / askDelete.
 */
export function useTaskDialogs() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks()
  const { showToast } = useToast()
  const [editor, setEditor] = useState({ open: false, task: null })
  const [toDelete, setToDelete] = useState(null)
  const projects = useMemo(() => getProjects(tasks), [tasks])

  const closeEditor = () => setEditor((previous) => ({ ...previous, open: false }))

  const handleSubmit = (data) => {
    if (editor.task) {
      updateTask(editor.task.id, data)
      showToast('Task updated')
    } else {
      addTask(data)
      showToast('Task created')
    }
    closeEditor()
  }

  const handleDelete = () => {
    deleteTask(toDelete.id)
    showToast(`Deleted “${toDelete.title}”`)
    setToDelete(null)
  }

  const dialogs = (
    <>
      <Modal open={editor.open} onClose={closeEditor} title={editor.task ? 'Edit task' : 'New task'}>
        <TaskForm task={editor.task} projects={projects} onSubmit={handleSubmit} onCancel={closeEditor} />
      </Modal>
      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this task?"
        message={toDelete ? `“${toDelete.title}” will be permanently removed from this browser. This cannot be undone.` : ''}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  )

  return {
    dialogs,
    openCreate: () => setEditor({ open: true, task: null }),
    openEdit: (task) => setEditor({ open: true, task }),
    askDelete: (task) => setToDelete(task),
  }
}
