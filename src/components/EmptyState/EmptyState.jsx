import styles from './EmptyState.module.css'

// Per-filter copy: heading, subtext, and whether the CTA button shows
const FILTER_CONTENT = {
  all: {
    heading: 'No tasks yet',
    subtext:  'Add your first task above and start getting things done!',
    showCta:  true,
  },
  active: {
    heading: 'All caught up!',
    subtext:  "You've completed every active task. Great work! 🎉",
    showCta:  false,
  },
  completed: {
    heading: 'Nothing completed yet',
    subtext:  'Complete a task and it will appear here.',
    showCta:  false,
  },
}

// Illustration icons — defined outside component to avoid re-creation on render
const ClipboardIcon = (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    />
    <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const CheckCircleIcon = (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M22 11.08V12a10 10 0 11-5.93-9.14"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    />
    <path
      d="M22 4L12 14.01l-3-3"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
)

const TrophyIcon = (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M6 9H4a2 2 0 000 4c0 1.5 1.5 3 2 3h12c.5 0 2-1.5 2-3a2 2 0 000-4h-2"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    />
    <path d="M6 9V4h12v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 17v3M8 20h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const FILTER_ICON = {
  all:       ClipboardIcon,
  active:    CheckCircleIcon,
  completed: TrophyIcon,
}

function EmptyState({ filter = 'all' }) {
  const content = FILTER_CONTENT[filter] ?? FILTER_CONTENT.all
  const icon    = FILTER_ICON[filter]    ?? FILTER_ICON.all

  return (
    <div className={styles.wrapper} role="status" aria-label={content.heading}>
      <div className={styles.illustration} aria-hidden="true">
        <div className={styles.ring1} />
        <div className={styles.ring2} />
        <div className={styles.ring3} />

        <div className={styles.iconCircle}>{icon}</div>

        <span className={`${styles.dot} ${styles.dot1}`} />
        <span className={`${styles.dot} ${styles.dot2}`} />
        <span className={`${styles.dot} ${styles.dot3}`} />
      </div>

      <h3 className={styles.heading}>{content.heading}</h3>
      <p className={styles.subtext}>{content.subtext}</p>

      {content.showCta && (
        <button className={styles.cta} type="button" id="empty-add-task-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          Add your first task
        </button>
      )}
    </div>
  )
}

export default EmptyState
