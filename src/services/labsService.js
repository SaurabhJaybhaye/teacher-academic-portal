import labsData from '../data/labs.json'

/**
 * Fetches all lab manual experiments sorted by subject and experiment number.
 *
 * @returns {Promise<Array>}
 */
export async function getLabManuals() {
  return structuredClone(labsData).sort((a, b) => {
    if (a.subject !== b.subject) {
      return a.subject.localeCompare(b.subject)
    }
    return a.experimentNumber - b.experimentNumber
  })
}

/**
 * Fetches lab manual experiments filtered by subject.
 *
 * @param {string} subject
 * @returns {Promise<Array>}
 */
export async function getLabManualsBySubject(subject) {
  const records = await getLabManuals()
  if (!subject || subject === 'All') {
    return records
  }
  return records.filter((item) => item.subject === subject)
}
