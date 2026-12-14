import Button from '../components/Button'
import Card from '../components/Card'
import styles from './NotFound.module.css'

/**
 * Fallback view for unmatched routes.
 */
export default function NotFound() {
  return (
    <Card as="section" className={styles.card}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page Not Found</h1>
      <p className={styles.description}>
        The academic resource or route you requested does not exist.
      </p>
      <Button to="/" variant="primary">
        Back to Teacher Profile
      </Button>
    </Card>
  )
}
