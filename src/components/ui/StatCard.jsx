import { motion } from 'framer-motion'
import styles from './StatCard.module.css'

export default function StatCard({ icon: Icon, label, value, hint, index = 0 }) {
  return (
    <motion.div
      className={`card ${styles.stat}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
    >
      <div className={styles.icon}>
        <Icon size={18} aria-hidden="true" />
      </div>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
      {hint && <p className={styles.hint}>{hint}</p>}
    </motion.div>
  )
}
