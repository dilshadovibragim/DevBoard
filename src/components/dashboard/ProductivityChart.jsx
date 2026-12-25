import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import styles from './Dashboard.module.css'

// Recharts needs real color values, so these mirror the CSS variables in global.css.
const COLORS = { created: '#6cb6ff', completed: '#b6f23a', grid: '#252930', text: '#8d949f' }

export default function ProductivityChart({ data }) {
  const total = data.reduce((sum, day) => sum + day.Created + day.Completed, 0)
  const summary = `Tasks created and completed per day over the last ${data.length} days.`

  if (total === 0) {
    return <div className={styles.chartEmpty}>No tasks were created or completed in the last {data.length} days.</div>
  }

  return (
    <>
      <div className={styles.legend} aria-hidden="true">
        <span><i className={styles.dot} style={{ background: COLORS.created }} /> Created</span>
        <span><i className={styles.dot} style={{ background: COLORS.completed }} /> Completed</span>
      </div>
      <div className={styles.chartWrap} role="img" aria-label={summary}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }} barGap={4}>
            <CartesianGrid stroke={COLORS.grid} vertical={false} />
            <XAxis dataKey="label" tick={{ fill: COLORS.text, fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis allowDecimals={false} tick={{ fill: COLORS.text, fontSize: 12 }} tickLine={false} axisLine={false} />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.04)' }}
              contentStyle={{ background: '#20242a', border: '1px solid #353b44', borderRadius: 8, color: '#e9ebee' }}
              labelStyle={{ color: '#e9ebee' }}
            />
            <Bar dataKey="Created" fill={COLORS.created} radius={[4, 4, 0, 0]} maxBarSize={22} />
            <Bar dataKey="Completed" fill={COLORS.completed} radius={[4, 4, 0, 0]} maxBarSize={22} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="sr-only">
      <table>
        <caption>{summary}</caption>
        <thead><tr><th>Day</th><th>Created</th><th>Completed</th></tr></thead>
        <tbody>
          {data.map((day) => (
            <tr key={day.date}><td>{day.date}</td><td>{day.Created}</td><td>{day.Completed}</td></tr>
          ))}
        </tbody>
      </table>
      </div>
    </>
  )
}
