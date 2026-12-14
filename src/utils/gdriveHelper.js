/**
 * Extracts a Google Drive file ID from common share/view/download URL formats.
 *
 * @param {string} url
 * @returns {string|null}
 */
export function getDriveFileId(url) {
  if (!url || typeof url !== 'string') {
    return null
  }

  const trimmed = url.trim()

  const pathMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (pathMatch?.[1]) {
    return pathMatch[1]
  }

  const docsMatch = trimmed.match(/\/(?:document|spreadsheets|presentation)\/d\/([a-zA-Z0-9_-]+)/)
  if (docsMatch?.[1]) {
    return docsMatch[1]
  }

  const queryMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (queryMatch?.[1]) {
    return queryMatch[1]
  }

  return null
}

/**
 * Checks whether a Google Drive URL points to a folder.
 *
 * @param {string} url
 * @returns {boolean}
 */
export function isDriveFolder(url) {
  return typeof url === 'string' && /\/folders\/[a-zA-Z0-9_-]+/.test(url)
}

/**
 * Converts a Google Drive share link into an embeddable /preview URL.
 *
 * @param {string} url
 * @returns {string}
 */
export function getDrivePreviewUrl(url) {
  if (!url || isDriveFolder(url)) {
    return url || ''
  }

  const fileId = getDriveFileId(url)
  if (!fileId) {
    return url
  }

  return `https://drive.google.com/file/d/${fileId}/preview`
}

/**
 * Converts a Google Drive share link into a direct download URL.
 *
 * @param {string} url
 * @returns {string}
 */
export function getDriveDownloadUrl(url) {
  if (!url || isDriveFolder(url)) {
    return url || ''
  }

  const fileId = getDriveFileId(url)
  if (!fileId) {
    return url
  }

  return `https://drive.google.com/uc?export=download&id=${fileId}`
}
