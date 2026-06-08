import styles from './TaskItem.module.css'

// Maps priority value → display label and CSS module class name
const PRIORITY_CONFIG = {
  high:   { label: 'High',   cls: styles.priorityHigh   },
  medium: { label: 'Medium', cls: styles.priorityMedium },
  low:    { label: 'Low',    cls: styles.priorityLow    },
}

function TaskItem({ id, title, category, priority, completed, dueDate, onToggle, onDelete }) {
  const priorityConfig = PRIORITY_CONFIG[priority]

  return (
    <article
      className={`${styles.item} ${completed ? styles.itemDone : ''}`}
      aria-label={title}
    >
      {/* Toggle completion */}
      <button
        className={`${styles.checkbox} ${completed ? styles.checkboxDone : ''}`}
        type="button"
        aria-label={completed ? 'Mark incomplete' : 'Mark complete'}
        onClick={() => onToggle(id)}
      >
        {completed && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20 6L9 17l-5-5"
              stroke="currentColor" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Title + metadata */}
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>

        {(category || dueDate) && (
          <div className={styles.meta}>
            {category && (
              <span className={styles.tag}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"
                    stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
                {category}
              </span>
            )}
            {dueDate && (
              <span className={styles.tag}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                {dueDate}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Priority badge + delete action */}
      <div className={styles.right}>
        {priorityConfig && (
          <span className={`${styles.priority} ${priorityConfig.cls}`}>
            {priorityConfig.label}
          </span>
        )}

        <div className={styles.actionGroup}>
          <button
            className={`${styles.actionBtn} ${styles.deleteBtn}`}
            type="button"
            aria-label="Delete task"
            onClick={() => onDelete(id)}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <polyline points="3 6 5 6 21 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path
                d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6"
                stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
              />
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}

export default TaskItem
