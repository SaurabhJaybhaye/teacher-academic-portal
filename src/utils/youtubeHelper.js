/**
 * Extracts a YouTube video ID from standard watch, share, or embed URLs.
 *
 * @param {string} url
 * @returns {string|null}
 */
export function getYouTubeVideoId(url) {
  if (!url || typeof url !== 'string') {
    return null
  }

  const trimmed = url.trim()
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtube\.com\/watch\?.*&v=)([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
  ]

  for (const pattern of patterns) {
    const match = trimmed.match(pattern)
    if (match?.[1]) {
      return match[1]
    }
  }

  return null
}

/**
 * Extracts a YouTube playlist ID when present.
 *
 * @param {string} url
 * @returns {string|null}
 */
export function getYouTubePlaylistId(url) {
  if (!url || typeof url !== 'string') {
    return null
  }

  const match = url.match(/[?&]list=([a-zA-Z0-9_-]+)/)
  return match?.[1] || null
}

/**
 * Builds a privacy-enhanced YouTube embed URL from a video or playlist URL.
 *
 * @param {string} url
 * @returns {string}
 */
export function getYouTubeEmbedUrl(url) {
  const videoId = getYouTubeVideoId(url)
  const playlistId = getYouTubePlaylistId(url)

  if (videoId) {
    const listQuery = playlistId ? `?list=${encodeURIComponent(playlistId)}` : ''
    return `https://www.youtube-nocookie.com/embed/${videoId}${listQuery}`
  }

  if (playlistId) {
    return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlistId)}`
  }

  return ''
}
