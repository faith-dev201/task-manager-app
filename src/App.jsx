import { useState } from 'react'
import styles from './App.module.css'
import { Header, TaskInput, StatsCards, TaskList } from './components'
import { generateId, computeStats, applyFilterAndSort } from './utils'

const INITIAL_TASKS = [
  { id: generateId(), title: 'Design the onboarding flow screens',      completed: false },
  { id: generateId(), title: 'Review pull request for the API refactor', completed: false },
  { id: generateId(), title: 'Buy groceries — apples, bread, olive oil', completed: true  },
  { id: generateId(), title: 'Schedule dentist appointment',             completed: false },
  { id: generateId(), title: 'Write weekly retrospective notes',         completed: true  },
]

function App() {
  const [tasks,  setTasks]  = useState(INITIAL_TASKS)
  const [filter, setFilter] = useState('all')     // 'all' | 'active' | 'completed'
  const [sort,   setSort]   = useState('created') // 'created' | 'name'

  // ── Task mutations ────────────────────────────────────────────
  function addTask(title) {
    setTasks((prev) => [
      { id: generateId(), title, completed: false },
      ...prev,
    ])
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((t) => !t.completed))
  }

  // ── Derived values ────────────────────────────────────────────
  const stats       = computeStats(tasks)
  const visibleTasks = applyFilterAndSort(tasks, filter, sort)

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>
        <div className={styles.container}>
          <TaskInput
            tasks={tasks}
            onAddTask={addTask}
          />

          <StatsCards
            total={stats.total}
            completed={stats.completed}
            pending={stats.pending}
          />

          <TaskList
            tasks={visibleTasks}
            filter={filter}
            sort={sort}
            totalCount={tasks.length}
            activeCount={stats.pending}
            completedCount={stats.completed}
            onFilterChange={setFilter}
            onSortChange={setSort}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onClearCompleted={clearCompleted}
          />
        </div>
      </main>
    </div>
  )
}

export default App
