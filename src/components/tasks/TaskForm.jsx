import { useState } from 'react'
import Field from '../ui/Field.jsx'
import { PRIORITIES, STATUSES } from '../../utils/constants.js'
import { isValidISODate } from '../../utils/dates.js'
import styles from './Tasks.module.css'

const EMPTY = { title: '', description: '', priority: 'Medium', status: 'Todo', dueDate: '', project: '' }

function validate(values) {
  const errors = {}
  const title = values.title.trim()
  if (!title) errors.title = 'Title is required.'
  else if (title.length > 100) errors.title = 'Title must be 100 characters or fewer.'
  if (values.description.length > 500) errors.description = 'Description must be 500 characters or fewer.'
  if (values.dueDate && !isValidISODate(values.dueDate)) errors.dueDate = 'Enter a valid date.'
  if (values.project.trim().length > 40) errors.project = 'Project name must be 40 characters or fewer.'
  return errors
}

export default function TaskForm({ task, projects = [], onSubmit, onCancel }) {
  const [values, setValues] = useState(() =>
    task
      ? {
          title: task.title,
          description: task.description,
          priority: task.priority,
          status: task.status,
          dueDate: task.dueDate ?? '',
          project: task.project,
        }
      : EMPTY,
  )
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstError = Object.keys(found)[0]
    if (firstError) {
      document.getElementById(`task-${firstError}`)?.focus()
      return
    }
    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      priority: values.priority,
      status: values.status,
      dueDate: values.dueDate || null,
      project: values.project.trim(),
    })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Field id="task-title" label="Title" error={errors.title}>
        {(aria) => (
          <input className="input" name="title" value={values.title} onChange={handleChange} maxLength={120} data-autofocus {...aria} />
        )}
      </Field>
      <Field id="task-description" label="Description" optional error={errors.description}>
        {(aria) => <textarea className="input" name="description" value={values.description} onChange={handleChange} {...aria} />}
      </Field>
      <div className={styles.formRow}>
        <Field id="task-priority" label="Priority">
          {(aria) => (
            <select className="input" name="priority" value={values.priority} onChange={handleChange} {...aria}>
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          )}
        </Field>
        <Field id="task-status" label="Status">
          {(aria) => (
            <select className="input" name="status" value={values.status} onChange={handleChange} {...aria}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          )}
        </Field>
      </div>
      <div className={styles.formRow}>
        <Field id="task-dueDate" label="Due date" optional error={errors.dueDate}>
          {(aria) => <input className="input" type="date" name="dueDate" value={values.dueDate} onChange={handleChange} {...aria} />}
        </Field>
        <Field id="task-project" label="Project" optional error={errors.project}>
          {(aria) => (
            <>
              <input className="input" name="project" list="task-projects" value={values.project} onChange={handleChange} autoComplete="off" {...aria} />
              <datalist id="task-projects">
                {projects.map((p) => <option key={p} value={p} />)}
              </datalist>
            </>
          )}
        </Field>
      </div>
      <div className={styles.formActions}>
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn--primary">{task ? 'Save changes' : 'Create task'}</button>
      </div>
    </form>
  )
}
