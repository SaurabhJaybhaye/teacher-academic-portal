import styles from './Card.module.css'

/**
 * Surface container card for academic items.
 *
 * @param {{ children: React.ReactNode, as?: 'article' | 'section' | 'div', className?: string, padded?: boolean }} props
 */
export default function Card({
  children,
  as: Component = 'article',
  className = '',
  padded = true,
}) {
  return (
    <Component
      className={`${styles.card} ${padded ? styles.padded : ''} ${className}`.trim()}
    >
      {children}
    </Component>
  )
}
