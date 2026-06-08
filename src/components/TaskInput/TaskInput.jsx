import { useState, useRef, useCallback } from 'react'
import styles from './TaskInput.module.css'
import { isDuplicateTitle } from '../../utils'

// Validation error keys → user-facing messages
const ERROR_MESSAGES = {
  empty:     'Task title cannot be empty.',
  duplicate: 'A task with this name already exists.',
}

function TaskInput({ tasks, onAddTask }) {
  const [title,   setTitle]   = useState('')
  const [error,   setError]   = useState('') // keyof ERROR_MESSAGES | ''
  const [shaking, setShaking] = useState(false)
  const inputRef = useRef(null)

  function validate(value) {
    if (!value.trim())                     return 'empty'
    if (isDuplicateTitle(tasks, value))    return 'duplicate'
    return null
  }

  const triggerShake = useCallback(() => {
    setShaking(true)
    const id = setTimeout(() => setShaking(false), 400)
    return () => clearTimeout(id) // cleanup if component unmounts mid-shake
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    const validationError = validate(title)
    if (validationError) {
      setError(validationError)
      triggerShake()
      inputRef.current?.focus()
      return
    }
    onAddTask(title.trim())
    setTitle('')
    setError('')
  }

  function handleChange(e) {
    setTitle(e.target.value)
    if (error) setError('') // clear error as soon as the user edits
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter')  handleSubmit(e)
    if (e.key === 'Escape') { setTitle(''); setError('') }
  }

  const hasError = Boolean(error)

  return (
    <section className={styles.section} aria-label="Add new task">
      <div className={styles.card}>
        <h2 className={styles.heading}>What needs to be done?</h2>

        <div className={styles.inputRow}>
          {/* ── Text field ── */}
          <div className={`${styles.inputWrapper} ${shaking ? styles.shake : ''}`}>
            <svg
              className={`${styles.inputIcon} ${hasError ? styles.inputIconError : ''}`}
              width="18" height="18" viewBox="0 0 24 24" fill="none"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>

            <input
              ref={inputRef}
              id="task-input"
              className={`${styles.input} ${hasError ? styles.inputError : ''}`}
              type="text"
              placeholder="e.g. Design the onboarding flow…"
              aria-label="Task title"
              aria-invalid={hasError}
              aria-describedby="task-input-error"
              value={title}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              autoComplete="off"
            />

            {/* Validation message — always in DOM so aria-live works reliably */}
            <div
              id="task-input-error"
              role="alert"
              aria-live="polite"
              className={`${styles.errorMsg} ${hasError ? styles.errorMsgVisible : ''}`}
            >
              {hasError && (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  {ERROR_MESSAGES[error]}
                </>
              )}
            </div>
          </div>

          {/* ── Controls ── */}
          <div className={styles.controls}>
            <select className={styles.select} id="task-priority" aria-label="Priority">
              <option value="">Priority</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>

            <select className={styles.select} id="task-category" aria-label="Category">
              <option value="">Category</option>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="shopping">Shopping</option>
              <option value="health">Health</option>
            </select>

            <button
              className={styles.addBtn}
              id="add-task-btn"
              type="button"
              onClick={handleSubmit}
              title="Add task (Enter)"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              Add Task
            </button>
          </div>
        </div>

        <p className={styles.hint}>
          <kbd className={styles.kbd}>Enter</kbd> to add &nbsp;·&nbsp;
          <kbd className={styles.kbd}>Esc</kbd> to clear
        </p>
      </div>
    </section>
  )
}

export default TaskInput
