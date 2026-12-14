import Button from './Button'
import styles from './EmptyState.module.css'

/**
 * Displays empty search/filter feedback or recoverable error feedback.
 *
 * @param {{
 *   title: string,
 *   description: string,
 *   variant?: 'empty' | 'error',
 *   actionLabel?: string,
 *   onAction?: () => void,
 * }} props
 */
export default function EmptyState({
  title,
  description,
  variant = 'empty',
  actionLabel,
  onAction,
}) {
  const isError = variant === 'error'

  return (
    <section
      className={`${styles.box} ${isError ? styles.error : ''}`.trim()}
      role={isError ? 'alert' : 'status'}
    >
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      {actionLabel && onAction && (
        <Button variant={isError ? 'primary' : 'outline'} size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </section>
  )
}
