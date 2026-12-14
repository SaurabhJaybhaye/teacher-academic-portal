import projectsData from '../data/projects.json'

/**
 * Fetches all student & academic project showcases.
 *
 * @returns {Promise<Array>}
 */
export async function getProjects() {
  return structuredClone(projectsData)
}

/**
 * Fetches projects filtered by category (Mini Project / Final Year).
 *
 * @param {string} category
 * @returns {Promise<Array>}
 */
export async function getProjectsByCategory(category) {
  const records = await getProjects()
  if (!category || category === 'All') {
    return records
  }
  return records.filter((item) => item.category === category)
}
