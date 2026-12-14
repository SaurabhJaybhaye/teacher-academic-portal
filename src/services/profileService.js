import profileData from '../data/profile.json'

/**
 * Fetches the teacher profile details.
 * V2 migration note: replace JSON import with a Firestore document fetch.
 *
 * @returns {Promise<Object>}
 */
export async function getProfile() {
  return structuredClone(profileData)
}
