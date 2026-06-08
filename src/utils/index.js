/**
 * Generates a unique task ID (timestamp + random suffix).
 * Collision probability is negligible for client-side task lists.
 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

/**
 * Derives task statistics from the tasks array.
 * Returns total, completed, and pending counts.
 */
export function computeStats(tasks) {
  const total     = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  return { total, completed, pending: total - completed }
}

/**
 * Returns a filtered + sorted copy of tasks.
 * Does not mutate the original array.
 */
export function applyFilterAndSort(tasks, filter, sort) {
  const filtered = tasks.filter((t) => {
    if (filter === 'active')    return !t.completed
    if (filter === 'completed') return  t.completed
    return true
  })

  if (sort === 'name') {
    return [...filtered].sort((a, b) => a.title.localeCompare(b.title))
  }

  return filtered // 'created' preserves insertion order
}

/**
 * Case-insensitive duplicate check against an existing task list.
 */
export function isDuplicateTitle(tasks, title) {
  const normalised = title.trim().toLowerCase()
  return tasks.some((t) => t.title.toLowerCase() === normalised)
}
