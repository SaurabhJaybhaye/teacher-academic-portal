import { Link } from 'react-router-dom'
import styles from './Button.module.css'

/**
 * Reusable button supporting native buttons, internal routes, and safe external links.
 *
 * @param {{
 *   children: React.ReactNode,
 *   variant?: 'primary' | 'secondary' | 'outline' | 'ghost',
 *   size?: 'sm' | 'md',
 *   href?: string,
 *   to?: string,
 *   external?: boolean,
 *   className?: string,
 *   type?: 'button' | 'submit' | 'reset',
 * }} props
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  external = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {}
    return (
      <a href={href} className={classes} {...externalProps} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}
