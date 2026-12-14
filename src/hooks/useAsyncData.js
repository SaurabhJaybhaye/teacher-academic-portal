import { useCallback, useEffect, useState } from 'react'

/**
 * Reusable hook to execute an async service call with loading, error, and retry state.
 *
 * @template T
 * @param {() => Promise<T>} fetcher
 * @returns {{ data: T | null, loading: boolean, error: string | null, reload: () => void }}
 */
export function useAsyncData(fetcher) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadIndex, setReloadIndex] = useState(0)

  const reload = useCallback(() => {
    setReloadIndex((prev) => prev + 1)
  }, [])

  useEffect(() => {
    let active = true

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const result = await fetcher()
        if (active) {
          setData(result)
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load academic data.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      active = false
    }
  }, [fetcher, reloadIndex])

  return { data, loading, error, reload }
}
