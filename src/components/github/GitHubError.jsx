import { AlertTriangle } from 'lucide-react'
import styles from './GitHub.module.css'

const resetFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

function describe(error) {
  switch (error.kind) {
    case 'not-found':
      return { title: 'User not found', message: 'No GitHub user with that username exists. Check the spelling and try again.' }
    case 'rate-limit':
      return {
        title: 'GitHub rate limit reached',
        message: `Unauthenticated requests are limited to 60 per hour. ${
          error.resetAt ? `The limit resets around ${resetFormat.format(new Date(error.resetAt))}.` : 'Try again in a while.'
        }`,
      }
    case 'network':
      return { title: "Can't reach GitHub", message: error.message }
    case 'invalid':
      return { title: 'Invalid username', message: error.message }
    default:
      return { title: 'Something went wrong', message: error.message || 'An unexpected error occurred.' }
  }
}

export default function GitHubError({ error, onRetry }) {
  const { title, message } = describe(error)
  const canRetry = error.kind !== 'not-found' && error.kind !== 'invalid'
  return (
    <div className={styles.error} role="alert">
      <p className={styles.errorTitle}><AlertTriangle size={18} aria-hidden="true" /> {title}</p>
      <p>{message}</p>
      {canRetry && <button type="button" className="btn" onClick={onRetry}>Try again</button>}
    </div>
  )
}
