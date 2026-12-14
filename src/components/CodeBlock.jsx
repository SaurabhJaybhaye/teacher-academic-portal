import { useEffect, useMemo, useRef, useState } from 'react'
import Prism from 'prismjs'
import 'prismjs/components/prism-c'
import 'prismjs/components/prism-cpp'
import 'prismjs/components/prism-java'
import 'prismjs/components/prism-python'
import 'prismjs/components/prism-sql'
import 'prismjs/components/prism-bash'
import styles from './CodeBlock.module.css'

const LANGUAGE_LABELS = {
  c: 'C',
  cpp: 'C++',
  java: 'Java',
  python: 'Python',
  sql: 'SQL',
  javascript: 'JavaScript',
  js: 'JavaScript',
  bash: 'Bash',
  html: 'HTML',
  css: 'CSS',
}

/**
 * Syntax-highlighted code block with copy-to-clipboard feedback and horizontal scroll.
 *
 * @param {{ code: string, language?: string, title?: string }} props
 */
export default function CodeBlock({ code, language = 'javascript', title }) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(null)

  const normalizedLang = language.toLowerCase()
  const displayLang = LANGUAGE_LABELS[normalizedLang] || normalizedLang.toUpperCase()

  const highlightedHtml = useMemo(() => {
    const grammar = Prism.languages[normalizedLang] || Prism.languages.javascript
    return Prism.highlight(code || '', grammar, normalizedLang)
  }, [code, normalizedLang])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.lang}>{displayLang}</span>
          {title && <span className={styles.title}>{title}</span>}
        </div>
        <button
          type="button"
          className={`${styles.copyButton} ${copied ? styles.copied : ''}`.trim()}
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
        >
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>
      <pre className={styles.pre}>
        <code
          className={`language-${normalizedLang} ${styles.code}`}
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
        />
      </pre>
    </div>
  )
}
