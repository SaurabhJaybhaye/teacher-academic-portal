import { useEffect } from 'react'
import { getDriveDownloadUrl, getDrivePreviewUrl } from '../utils/gdriveHelper'
import Button from './Button'
import styles from './PdfViewerModal.module.css'

/**
 * Accessible modal for inline Google Drive PDF preview and direct download.
 *
 * @param {{ isOpen: boolean, title: string, driveUrl: string, onClose: () => void }} props
 */
export default function PdfViewerModal({ isOpen, title, driveUrl, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  const previewUrl = getDrivePreviewUrl(driveUrl)
  const downloadUrl = getDriveDownloadUrl(driveUrl)

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={onClose}
    >
      <div className={styles.modal} onClick={(event) => event.stopPropagation()}>
        <header className={styles.header}>
          <h2 id="pdf-modal-title" className={styles.title}>
            {title}
          </h2>
          <div className={styles.actions}>
            <Button href={downloadUrl} external variant="outline" size="sm">
              Download PDF
            </Button>
            <Button href={driveUrl} external variant="secondary" size="sm">
              Open in Drive
            </Button>
            <button
              type="button"
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close document preview"
            >
              ✕
            </button>
          </div>
        </header>

        <div className={styles.viewer}>
          {previewUrl ? (
            <iframe
              src={previewUrl}
              title={`Preview of ${title}`}
              className={styles.iframe}
              allow="autoplay"
            />
          ) : (
            <p className={styles.fallback}>
              Preview is unavailable for this link. Use &ldquo;Open in Drive&rdquo; above.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
