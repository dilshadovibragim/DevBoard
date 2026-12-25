import { useState } from 'react'
import Field from '../ui/Field.jsx'
import { isValidISODate } from '../../utils/dates.js'
import styles from '../tasks/Tasks.module.css'

export default function GoalForm({ goal, onSubmit, onCancel }) {
  const [values, setValues] = useState({ title: goal?.title ?? '', targetDate: goal?.targetDate ?? '' })
  const [errors, setErrors] = useState({})

  const handleChange = (event) => setValues((v) => ({ ...v, [event.target.name]: event.target.value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = {}
    const title = values.title.trim()
    if (!title) found.title = 'Goal title is required.'
    else if (title.length > 100) found.title = 'Title must be 100 characters or fewer.'
    if (values.targetDate && !isValidISODate(values.targetDate)) found.targetDate = 'Enter a valid date.'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`goal-${first}`)?.focus()
      return
    }
    onSubmit({ title, targetDate: values.targetDate || null })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Field id="goal-title" label="Goal" error={errors.title}>
        {(aria) => <input className="input" name="title" value={values.title} onChange={handleChange} maxLength={120} placeholder="e.g. Finish a React project" data-autofocus {...aria} />}
      </Field>
      <Field id="goal-targetDate" label="Target date" optional error={errors.targetDate}>
        {(aria) => <input className="input" type="date" name="targetDate" value={values.targetDate} onChange={handleChange} {...aria} />}
      </Field>
      <div className={styles.formActions}>
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn--primary">{goal ? 'Save changes' : 'Add goal'}</button>
      </div>
    </form>
  )
}
