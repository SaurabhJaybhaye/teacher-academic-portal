import notesData from '../data/notes.json'

/**
 * Fetches all unit-wise lecture notes.
 *
 * @returns {Promise<Array>}
 */
export async function getNotes() {
  return structuredClone(notesData)
}

/**
 * Fetches lecture notes filtered by subject.
 *
 * @param {string} subject
 * @returns {Promise<Array>}
 */
export async function getNotesBySubject(subject) {
  const records = await getNotes()
  if (!subject || subject === 'All') {
    return records
  }
  return records.filter((item) => item.subject === subject)
}
