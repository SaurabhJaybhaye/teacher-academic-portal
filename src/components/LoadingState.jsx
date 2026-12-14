import styles from './LoadingState.module.css'

/**
 * Accessible loading indicator for async service requests.
 *
 * @param {{ label?: string }} props
 */
export default function LoadingState({ label = 'Loading academic resources...' }) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </div>
  )
}
