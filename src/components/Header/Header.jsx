import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logoMark} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 11l3 3L22 4"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round"
              />
              <path
                d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>TaskFlow</span>
            <span className={styles.brandTagline}>Stay focused. Get things done.</span>
          </div>
        </div>

        {/* User avatar — placeholder for future auth integration */}
        <nav className={styles.actions} aria-label="User navigation">
          <button className={styles.avatarBtn} type="button" aria-label="Open user menu">
            <span className={styles.avatarInitials} aria-hidden="true">JD</span>
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
