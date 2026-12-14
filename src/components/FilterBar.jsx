import Button from './Button'
import styles from './FilterBar.module.css'

/**
 * Reusable search and select filter bar for academic resource pages.
 *
 * @param {{
 *   searchQuery?: string,
 *   onSearchChange?: (value: string) => void,
 *   searchPlaceholder?: string,
 *   filters?: Array<{ id: string, label: string, value: string, options: string[], onChange: (value: string) => void }>,
 *   onReset?: () => void,
 *   hasActiveFilters?: boolean,
 *   resultCount?: number,
 * }} props
 */
export default function FilterBar({
  searchQuery = '',
  onSearchChange,
  searchPlaceholder = 'Search...',
  filters = [],
  onReset,
  hasActiveFilters = false,
  resultCount,
}) {
  return (
    <section className={styles.bar} aria-label="Filter resources">
      <div className={styles.controls}>
        {onSearchChange && (
          <div className={styles.field}>
            <label htmlFor="portal-search-input" className={styles.label}>
              Search
            </label>
            <input
              id="portal-search-input"
              type="search"
              className={styles.input}
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={searchPlaceholder}
            />
          </div>
        )}

        {filters.map((filter) => (
          <div key={filter.id} className={styles.field}>
            <label htmlFor={filter.id} className={styles.label}>
              {filter.label}
            </label>
            <select
              id={filter.id}
              className={styles.select}
              value={filter.value}
              onChange={(event) => filter.onChange(event.target.value)}
            >
              {filter.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className={styles.meta}>
        {typeof resultCount === 'number' && (
          <span className={styles.count}>
            Showing <strong>{resultCount}</strong> {resultCount === 1 ? 'item' : 'items'}
          </span>
        )}
        {hasActiveFilters && onReset && (
          <Button variant="ghost" size="sm" onClick={onReset}>
            Clear filters
          </Button>
        )}
      </div>
    </section>
  )
}
