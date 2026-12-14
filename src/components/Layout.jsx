import Footer from './Footer'
import Navbar from './Navbar'
import styles from './Layout.module.css'

/**
 * Shared page shell wrapping Navbar, main landmark, and Footer.
 *
 * @param {{ children: React.ReactNode }} props
 */
export default function Layout({ children }) {
  return (
    <div className={styles.shell}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className={styles.main}>
        <div className="container">{children}</div>
      </main>
      <Footer />
    </div>
  )
}
