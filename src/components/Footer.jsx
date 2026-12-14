import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

/**
 * Academic portal footer with quick module links.
 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.info}>
          <p className={styles.title}>CS Teacher Academic Portal</p>
          <p className={styles.subtitle}>
            Structured Computer Science syllabus, lab manuals, unit notes, lectures, and projects.
          </p>
        </div>

        <nav aria-label="Footer navigation" className={styles.links}>
          <Link to="/syllabus" className={styles.link}>
            Syllabus
          </Link>
          <Link to="/labs" className={styles.link}>
            Lab Manuals
          </Link>
          <Link to="/notes" className={styles.link}>
            Notes
          </Link>
          <Link to="/lectures" className={styles.link}>
            Lectures
          </Link>
          <Link to="/projects" className={styles.link}>
            Projects
          </Link>
        </nav>
      </div>
    </footer>
  )
}
