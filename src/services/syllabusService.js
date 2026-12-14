import syllabusData from '../data/syllabus.json'

/**
 * Fetches all syllabus records.
 *
 * @returns {Promise<Array>}
 */
export async function getSyllabus() {
  return structuredClone(syllabusData)
}

/**
 * Fetches syllabus records filtered by semester.
 *
 * @param {string} semester
 * @returns {Promise<Array>}
 */
export async function getSyllabusBySemester(semester) {
  const records = await getSyllabus()
  if (!semester || semester === 'All') {
    return records
  }
  return records.filter((item) => item.semester === semester)
}
