import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

const NAV_ITEMS = [
  { to: '/', label: 'Profile', end: true },
  { to: '/syllabus', label: 'Syllabus' },
  { to: '/labs', label: 'Lab Manuals' },
  { to: '/notes', label: 'Notes' },
  { to: '/lectures', label: 'Lectures' },
  { to: '/projects', label: 'Projects' },
]

/**
 * Responsive top navigation bar with accessible mobile menu toggle.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function handleClose() {
    setMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <NavLink to="/" className={styles.brand} onClick={handleClose}>
          <span className={styles.brandMark} aria-hidden="true">
            &lt;/&gt;
          </span>
          <span className={styles.brandText}>CS Academic Portal</span>
        </NavLink>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="primary-nav-links"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className={styles.menuIcon} aria-hidden="true">
            {menuOpen ? '✕' : '☰'}
          </span>
        </button>

        <nav
          id="primary-nav-links"
          aria-label="Primary navigation"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`.trim()}
        >
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={handleClose}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
