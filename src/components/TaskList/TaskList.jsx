import TaskItem from './TaskItem'
import EmptyState from '../EmptyState/EmptyState'
import styles from './TaskList.module.css'

const FILTER_TABS = [
  { id: 'all',       label: 'All'       },
  { id: 'active',    label: 'Active'    },
  { id: 'completed', label: 'Completed' },
]

function TaskList({
  tasks,
  filter,
  sort,
  totalCount,
  activeCount,
  completedCount,
  onFilterChange,
  onSortChange,
  onToggle,
  onDelete,
  onClearCompleted,
}) {
  const tabCounts = { all: totalCount, active: activeCount, completed: completedCount }
  const showEmpty = tasks.length === 0

  return (
    <section className={styles.section} aria-label="Task list">
      {/* ── Toolbar ── */}
      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="Filter tasks">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={filter === tab.id}
              className={`${styles.tab} ${filter === tab.id ? styles.tabActive : ''}`}
              id={`tab-${tab.id}`}
              onClick={() => onFilterChange(tab.id)}
            >
              {tab.label}
              <span className={styles.tabCount}>{tabCounts[tab.id]}</span>
            </button>
          ))}
        </div>

        <div className={styles.sortRow}>
          <span className={styles.sortLabel}>Sort by</span>
          <select
            className={styles.sortSelect}
            id="task-sort"
            aria-label="Sort tasks"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="created">Date created</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>

      {/* ── List / Empty State ── */}
      {showEmpty ? (
        <EmptyState filter={filter} />
      ) : (
        <ul className={styles.list} role="list">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskItem
                {...task}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            </li>
          ))}
        </ul>
      )}

      {/* ── Footer ── */}
      {!showEmpty && (
        <div className={styles.footer}>
          <span className={styles.footerText}>Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}</span>
          <button
            className={styles.clearDoneBtn}
            type="button"
            onClick={onClearCompleted}
            disabled={completedCount === 0}
          >
            Clear completed
          </button>
        </div>
      )}
    </section>
  )
}

export default TaskList
