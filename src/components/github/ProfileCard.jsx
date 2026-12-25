import { ExternalLink, MapPin } from 'lucide-react'
import styles from './GitHub.module.css'

export default function ProfileCard({ profile }) {
  return (
    <section className={`card ${styles.profile}`} aria-label="GitHub profile">
      {profile.avatarUrl && <img className={styles.avatar} src={profile.avatarUrl} alt={`${profile.login} avatar`} width="96" height="96" />}
      <div>
        <h2 className={styles.name}>{profile.name ?? profile.login}</h2>
        {profile.htmlUrl ? (
          <a className={styles.login} href={profile.htmlUrl} target="_blank" rel="noopener noreferrer">
            @{profile.login} <ExternalLink size={14} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : (
          <span>@{profile.login}</span>
        )}
        {profile.bio && <p className={styles.bio}>{profile.bio}</p>}
        {profile.location && (
          <p className={styles.bio}><MapPin size={14} aria-hidden="true" style={{ verticalAlign: '-2px' }} /> {profile.location}</p>
        )}
        <div className={styles.stats}>
          <p className={styles.stat}><strong>{profile.publicRepos}</strong><span>public repos</span></p>
          <p className={styles.stat}><strong>{profile.followers}</strong><span>followers</span></p>
          <p className={styles.stat}><strong>{profile.following}</strong><span>following</span></p>
        </div>
      </div>
    </section>
  )
}
