import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import FilterBar from '../components/FilterBar'
import LoadingState from '../components/LoadingState'
import PageHeader from '../components/PageHeader'
import PdfViewerModal from '../components/PdfViewerModal'
import { useAsyncData } from '../hooks/useAsyncData'
import { getNotes } from '../services'
import { getDriveDownloadUrl } from '../utils/gdriveHelper'
import styles from './Notes.module.css'

/**
 * Unit-wise Study Notes page with Google Drive PDF preview and download.
 */
export default function Notes() {
  const { data: notes, loading, error, reload } = useAsyncData(getNotes)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('All')
  const [selectedSemester, setSelectedSemester] = useState('All')
  const [activePdf, setActivePdf] = useState(null)

  const subjects = useMemo(() => {
    if (!notes) return ['All']
    return ['All', ...new Set(notes.map((item) => item.subject))]
  }, [notes])

  const semesters = useMemo(() => {
    if (!notes) return ['All']
    return ['All', ...new Set(notes.map((item) => item.semester))]
  }, [notes])

  const filteredNotes = useMemo(() => {
    if (!notes) return []
    const query = searchQuery.trim().toLowerCase()

    return notes.filter((item) => {
      const matchesSubject =
        selectedSubject === 'All' || item.subject === selectedSubject
      const matchesSemester =
        selectedSemester === 'All' || item.semester === selectedSemester
      if (!matchesSubject || !matchesSemester) return false
      if (!query) return true

      return (
        item.title.toLowerCase().includes(query) ||
        item.subject.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.topics?.some((topic) => topic.toLowerCase().includes(query))
      )
    })
  }, [notes, searchQuery, selectedSubject, selectedSemester])

  function handleReset() {
    setSearchQuery('')
    setSelectedSubject('All')
    setSelectedSemester('All')
  }

  if (loading) {
    return <LoadingState label="Loading unit notes..." />
  }

  if (error) {
    return (
      <EmptyState
        variant="error"
        title="Unable to load study notes"
        description={error}
        actionLabel="Try again"
        onAction={reload}
      />
    )
  }

  return (
    <div>
      <PageHeader
        title="Unit-Wise Notes"
        description="Downloadable PDF study guides and lecture handouts organized by subject and unit."
        badgeText={`${notes?.length ?? 0} Note Sets`}
      />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search by unit title, subject, or topic..."
        filters={[
          {
            id: 'notes-subject',
            label: 'Subject',
            value: selectedSubject,
            options: subjects,
            onChange: setSelectedSubject,
          },
          {
            id: 'notes-semester',
            label: 'Semester',
            value: selectedSemester,
            options: semesters,
            onChange: setSelectedSemester,
          },
        ]}
        hasActiveFilters={
          Boolean(searchQuery) ||
          selectedSubject !== 'All' ||
          selectedSemester !== 'All'
        }
        onReset={handleReset}
        resultCount={filteredNotes.length}
      />

      {filteredNotes.length === 0 ? (
        <EmptyState
          title="No matching notes found"
          description="Try clearing your subject or semester filters to view all available study materials."
          actionLabel="Clear filters"
          onAction={handleReset}
        />
      ) : (
        <div className={styles.grid}>
          {filteredNotes.map((note) => (
            <Card key={note.id} className={styles.card}>
              <div className={styles.badges}>
                <Badge variant="primary">{note.subject}</Badge>
                <Badge variant="accent">{note.unit}</Badge>
                <Badge variant="neutral">{note.semester}</Badge>
              </div>

              <h2 className={styles.title}>{note.title}</h2>
              <p className={styles.description}>{note.description}</p>

              {note.topics?.length > 0 && (
                <div className={styles.topics}>
                  {note.topics.map((topic) => (
                    <Badge key={topic} variant="neutral">
                      {topic}
                    </Badge>
                  ))}
                </div>
              )}

              <div className={styles.footer}>
                <span className={styles.updated}>Updated {note.updatedAt}</span>
                <div className={styles.actions}>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      setActivePdf({
                        title: `${note.subject} — ${note.title}`,
                        driveUrl: note.driveUrl,
                      })
                    }
                  >
                    Preview PDF
                  </Button>
                  <Button
                    href={getDriveDownloadUrl(note.driveUrl)}
                    external
                    variant="outline"
                    size="sm"
                  >
                    Download
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <PdfViewerModal
        isOpen={Boolean(activePdf)}
        title={activePdf?.title || ''}
        driveUrl={activePdf?.driveUrl || ''}
        onClose={() => setActivePdf(null)}
      />
    </div>
  )
}
