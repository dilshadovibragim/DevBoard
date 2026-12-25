import styles from './EmptyState.module.css'

export default function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className={styles.empty}>
      {Icon && <Icon size={26} aria-hidden="true" className={styles.icon} />}
      <h3 className={styles.title}>{title}</h3>
      {children && <p className={styles.text}>{children}</p>}
      {action}
    </div>
  )
}
