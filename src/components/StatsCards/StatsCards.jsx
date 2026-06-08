import StatCard from './StatCard'
import styles from './StatsCards.module.css'

// Icon definitions kept outside the component — stable references, no re-creation on render
const ICONS = {
  grid: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3"  y="3"  width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="3"  width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="3"  y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  checkCircle: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 4L12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  clock: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  barChart: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

function buildStats({ total, completed, pending, donePercent }) {
  return [
    {
      id:     'total',
      label:  'Total Tasks',
      value:  total,
      icon:   ICONS.grid,
      accent: 'indigo',
      trend:  `${total} task${total !== 1 ? 's' : ''} total`,
    },
    {
      id:     'completed',
      label:  'Completed',
      value:  completed,
      icon:   ICONS.checkCircle,
      accent: 'green',
      trend:  `${donePercent}% done`,
    },
    {
      id:     'pending',
      label:  'Pending',
      value:  pending,
      icon:   ICONS.clock,
      accent: 'amber',
      trend:  pending === 0 ? 'All done! 🎉' : `${pending} remaining`,
    },
    {
      id:     'progress',
      label:  'Progress',
      value:  `${donePercent}%`,
      icon:   ICONS.barChart,
      accent: 'indigo',
      trend:  completed > 0 ? 'Keep it up!' : 'Get started',
    },
  ]
}

function StatsCards({ total, completed, pending }) {
  const donePercent = total > 0 ? Math.round((completed / total) * 100) : 0
  const stats = buildStats({ total, completed, pending, donePercent })

  return (
    <section className={styles.grid} aria-label="Task statistics">
      {stats.map((stat) => (
        <StatCard key={stat.id} {...stat} />
      ))}
    </section>
  )
}

export default StatsCards
