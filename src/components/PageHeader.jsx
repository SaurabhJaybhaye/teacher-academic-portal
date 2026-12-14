import Badge from './Badge'
import styles from './PageHeader.module.css'

/**
 * Standard header banner for each academic module page.
 *
 * @param {{ title: string, description: string, badgeText?: string }} props
 */
export default function PageHeader({ title, description, badgeText }) {
  return (
    <section className={styles.header}>
      <div className={styles.titleRow}>
        <h1 className={styles.title}>{title}</h1>
        {badgeText && <Badge variant="primary">{badgeText}</Badge>}
      </div>
      <p className={styles.description}>{description}</p>
    </section>
  )
}
