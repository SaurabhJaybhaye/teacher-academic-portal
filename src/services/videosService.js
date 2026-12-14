import videosData from '../data/videos.json'

/**
 * Fetches all YouTube video lectures.
 *
 * @returns {Promise<Array>}
 */
export async function getVideos() {
  return structuredClone(videosData)
}

/**
 * Fetches YouTube video lectures filtered by subject.
 *
 * @param {string} subject
 * @returns {Promise<Array>}
 */
export async function getVideosBySubject(subject) {
  const records = await getVideos()
  if (!subject || subject === 'All') {
    return records
  }
  return records.filter((item) => item.subject === subject)
}
