import { useMemo, useState } from 'react'
import { ExternalLink, GitFork, SearchX, Star } from 'lucide-react'
import EmptyState from '../ui/EmptyState.jsx'
import { formatRelativeTime } from '../../utils/dates.js'
import styles from './GitHub.module.css'

const SORTS = {
  updated: { label: 'Recently updated', compare: (a, b) => new Date(b.updatedAt ?? 0) - new Date(a.updatedAt ?? 0) },
  stars: { label: 'Most stars', compare: (a, b) => b.stars - a.stars || new Date(b.updatedAt ?? 0) - new Date(a.updatedAt ?? 0) },
}

export default function RepoList({ repos, totalPublic }) {
  const [sort, setSort] = useState('updated')
  const [language, setLanguage] = useState('all')

  const languages = useMemo(() => [...new Set(repos.map((r) => r.language).filter(Boolean))].sort(), [repos])
  const visible = useMemo(
    () => repos.filter((r) => language === 'all' || r.language === language).sort(SORTS[sort].compare),
    [repos, sort, language],
  )

  return (
    <section aria-labelledby="repos-title">
      <h2 id="repos-title" className="sr-only">Public repositories</h2>
      <div className={styles.controls}>
        <div>
          <label htmlFor="repo-sort" className="sr-only">Sort repositories</label>
          <select id="repo-sort" className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([value, { label }]) => <option key={value} value={value}>Sort: {label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="repo-language" className="sr-only">Filter by language</label>
          <select id="repo-language" className="input" value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="all">All languages</option>
            {languages.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
      </div>
      <p className="muted" role="status" style={{ marginBottom: 12, fontSize: '0.85rem' }}>
        Showing {visible.length} of {repos.length} loaded repositories
        {totalPublic > repos.length && ` (GitHub reports ${totalPublic} public repos; only the ${repos.length} most recently updated are loaded)`}
      </p>
      {visible.length === 0 ? (
        <EmptyState icon={SearchX} title={repos.length === 0 ? 'No public repositories' : 'No repositories match'}>
          {repos.length === 0 ? 'This user has not published any public repositories.' : 'Choose a different language.'}
        </EmptyState>
      ) : (
        <ul className={styles.repos}>
          {visible.map((repo) => (
            <li key={repo.id} className={styles.repo}>
              {repo.htmlUrl ? (
                <a className={styles.repoName} href={repo.htmlUrl} target="_blank" rel="noopener noreferrer">
                  {repo.name} <ExternalLink size={13} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <span className={styles.repoName}>{repo.name}</span>
              )}
              {repo.isFork && <span className="badge badge--neutral" style={{ marginLeft: 8 }}>Fork</span>}
              <p className={styles.repoDesc}>{repo.description ?? 'No description provided.'}</p>
              <div className={styles.repoMeta}>
                {repo.language && <span><i className={styles.langDot} aria-hidden="true" />{repo.language}</span>}
                <span><Star size={14} aria-hidden="true" />{repo.stars}<span className="sr-only"> stars</span></span>
                <span><GitFork size={14} aria-hidden="true" />{repo.forks}<span className="sr-only"> forks</span></span>
                {repo.updatedAt && <span>Updated {formatRelativeTime(repo.updatedAt)}</span>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
