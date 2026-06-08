import styles from './StatsCards.module.css'

const ACCENT_MAP = {
  indigo: {
    bg: 'var(--color-primary-soft)',
    iconColor: 'var(--color-primary)',
    valueColor: 'var(--color-primary)',
  },
  green: {
    bg: 'var(--color-success-soft)',
    iconColor: 'var(--color-success)',
    valueColor: 'var(--color-success)',
  },
  amber: {
    bg: 'var(--color-warning-soft)',
    iconColor: 'var(--color-warning)',
    valueColor: 'var(--color-warning)',
  },
  red: {
    bg: 'var(--color-danger-soft)',
    iconColor: 'var(--color-danger)',
    valueColor: 'var(--color-danger)',
  },
}

function StatCard({ label, value, icon, accent, trend }) {
  const colors = ACCENT_MAP[accent] ?? ACCENT_MAP.indigo

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <div
          className={styles.iconWrap}
          style={{ background: colors.bg, color: colors.iconColor }}
        >
          {icon}
        </div>
        <span className={styles.trend}>{trend}</span>
      </div>
      <p className={styles.value} style={{ color: colors.valueColor }}>
        {value}
      </p>
      <p className={styles.label}>{label}</p>
    </article>
  )
}

export default StatCard
