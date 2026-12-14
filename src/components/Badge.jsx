import styles from './Badge.module.css'

/**
 * Compact status or category pill.
 *
 * @param {{ children: React.ReactNode, variant?: 'primary' | 'neutral' | 'accent' | 'success' | 'warning', className?: string }} props
 */
export default function Badge({ children, variant = 'neutral', className = '' }) {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${className}`.trim()}>
      {children}
    </span>
  )
}
