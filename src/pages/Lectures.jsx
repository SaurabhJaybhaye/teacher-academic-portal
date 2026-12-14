import { useMemo, useState } from 'react'
import EmptyState from '../components/EmptyState'
import FilterBar from '../components/FilterBar'
import LoadingState from '../components/LoadingState'
import PageHeader from '../components/PageHeader'
import VideoCard from '../components/VideoCard'
import { useAsyncData } from '../hooks/useAsyncData'
import { getVideos } from '../services'
import styles from './Lectures.module.css'

/**
 * YouTube Video Lectures page with playlist & subject filters.
 */
export default function Lectures() {
  const { data: videos, loading, error, reload } = useAsyncData(getVideos)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('All')
  const [selectedPlaylist, setSelectedPlaylist] = useState('All')

  const subjects = useMemo(() => {
    if (!videos) return ['All']
    return ['All', ...new Set(videos.map((item) => item.subject))]
  }, [videos])

  const playlists = useMemo(() => {
    if (!videos) return ['All']
    return ['All', ...new Set(videos.map((item) => item.playlist))]
  }, [videos])

  const filteredVideos = useMemo(() => {
    if (!videos) return []
    const query = searchQuery.trim().toLowerCase()

    return videos.filter((item) => {
      const matchesSubject =
        selectedSubject === 'All' || item.subject === selectedSubject
      const matchesPlaylist =
        selectedPlaylist === 'All' || item.playlist === selectedPlaylist
      if (!matchesSubject || !matchesPlaylist) return false
      if (!query) return true

      return (
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.subject.toLowerCase().includes(query) ||
        item.playlist.toLowerCase().includes(query)
      )
    })
  }, [videos, searchQuery, selectedSubject, selectedPlaylist])

  function handleReset() {
    setSearchQuery('')
    setSelectedSubject('All')
    setSelectedPlaylist('All')
  }

  if (loading) {
    return <LoadingState label="Loading video lectures..." />
  }

  if (error) {
    return (
      <EmptyState
        variant="error"
        title="Unable to load video lectures"
        description={error}
        actionLabel="Try again"
        onAction={reload}
      />
    )
  }

  return (
    <div>
      <PageHeader
        title="YouTube Video Lectures"
        description="Categorized Computer Science video playlists and concept walkthroughs with embedded players."
        badgeText={`${videos?.length ?? 0} Lectures`}
      />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search lecture titles or topics..."
        filters={[
          {
            id: 'lectures-subject',
            label: 'Subject',
            value: selectedSubject,
            options: subjects,
            onChange: setSelectedSubject,
          },
          {
            id: 'lectures-playlist',
            label: 'Playlist',
            value: selectedPlaylist,
            options: playlists,
            onChange: setSelectedPlaylist,
          },
        ]}
        hasActiveFilters={
          Boolean(searchQuery) ||
          selectedSubject !== 'All' ||
          selectedPlaylist !== 'All'
        }
        onReset={handleReset}
        resultCount={filteredVideos.length}
      />

      {filteredVideos.length === 0 ? (
        <EmptyState
          title="No matching lectures found"
          description="Try selecting a different subject or playlist, or clear the search query."
          actionLabel="Clear filters"
          onAction={handleReset}
        />
      ) : (
        <div className={styles.grid}>
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  )
}
