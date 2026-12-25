import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Field from '../components/ui/Field.jsx'
import ProfileCard from '../components/github/ProfileCard.jsx'
import RepoList from '../components/github/RepoList.jsx'
import GitHubError from '../components/github/GitHubError.jsx'
import { useGithubUser } from '../hooks/useGithubUser.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { isValidUsername } from '../services/githubApi.js'
import { STORAGE_KEYS } from '../utils/constants.js'
import { isValidGithubSummary } from '../utils/validators.js'
import styles from '../components/github/GitHub.module.css'

export default function GitHubPage() {
  usePageTitle('GitHub')
  const [summary, setSummary] = useLocalStorage(STORAGE_KEYS.github, null, isValidGithubSummary)
  const [username, setUsername] = useState(summary?.login ?? '')
  const [fieldError, setFieldError] = useState('')
  const [lastQuery, setLastQuery] = useState('')
  const { status, data, error, search } = useGithubUser()

  // Remember a short summary of the last successful lookup for the dashboard.
  useEffect(() => {
    if (status === 'success') {
      const { profile, fetchedAt } = data
      setSummary({
        login: profile.login,
        publicRepos: profile.publicRepos,
        followers: profile.followers,
        following: profile.following,
        fetchedAt,
      })
    }
  }, [status, data, setSummary])

  const submit = (event) => {
    event.preventDefault()
    const name = username.trim()
    if (!isValidUsername(name)) {
      setFieldError('Enter a valid GitHub username (letters, numbers and single hyphens, up to 39 characters).')
      return
    }
    setFieldError('')
    setLastQuery(name)
    search(name)
  }

  return (
    <>
      <PageHeader title="GitHub explorer" subtitle="Look up any public GitHub profile and browse its repositories." />

      <form className={styles.searchForm} onSubmit={submit} noValidate>
        <div className={styles.searchField}>
          <Field id="github-username" label="GitHub username" error={fieldError}>
            {(aria) => (
              <input
                className="input"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="e.g. torvalds"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                {...aria}
              />
            )}
          </Field>
        </div>
        <button type="submit" className="btn btn--primary" style={{ marginTop: 28 }} disabled={status === 'loading'}>
          <Search size={16} aria-hidden="true" /> {status === 'loading' ? 'Searching…' : 'Search'}
        </button>
      </form>

      <p className={`notice ${styles.rate}`}>
        DevBoard calls GitHub’s public API directly from your browser, without a token. GitHub allows 60 unauthenticated
        requests per hour per IP address, and each lookup uses 2. Results are cached for 5 minutes.
      </p>

      {status === 'idle' && (
        <p className="muted">Enter a username above to load a profile. Nothing is requested until you search.</p>
      )}

      {status === 'loading' && (
        <div role="status" aria-live="polite">
          <span className="sr-only">Loading GitHub profile…</span>
          <div className={styles.skeleton} style={{ height: 150, marginBottom: 16 }} />
          <div className={styles.skeleton} style={{ height: 90, marginBottom: 10 }} />
          <div className={styles.skeleton} style={{ height: 90 }} />
        </div>
      )}

      {status === 'error' && <GitHubError error={error} onRetry={() => search(lastQuery)} />}

      {status === 'success' && (
        <>
          <ProfileCard profile={data.profile} />
          <p className="muted" style={{ marginBottom: 16, fontSize: '0.8rem' }}>
            Data from the GitHub API{data.fromCache ? ' (cached in this session)' : ''}.
            {data.rate?.remaining != null && data.rate.limit != null && ` GitHub reports ${data.rate.remaining} of ${data.rate.limit} requests remaining this hour.`}
          </p>
          <RepoList repos={data.repos} totalPublic={data.profile.publicRepos} />
        </>
      )}
    </>
  )
}
