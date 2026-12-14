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
import { getSyllabus } from '../services'
import { getDriveDownloadUrl } from '../utils/gdriveHelper'
import styles from './Syllabus.module.css'

/**
 * Semester-wise and subject-wise Syllabus page with Google Drive PDF preview.
 */
export default function Syllabus() {
  const { data: syllabusList, loading, error, reload } = useAsyncData(getSyllabus)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSemester, setSelectedSemester] = useState('All')
  const [activePdf, setActivePdf] = useState(null)

  const semesters = useMemo(() => {
    if (!syllabusList) return ['All']
    return ['All', ...new Set(syllabusList.map((item) => item.semester))]
  }, [syllabusList])

  const filteredSyllabus = useMemo(() => {
    if (!syllabusList) return []
    const query = searchQuery.trim().toLowerCase()

    return syllabusList.filter((item) => {
      const matchesSemester =
        selectedSemester === 'All' || item.semester === selectedSemester
      if (!matchesSemester) return false
      if (!query) return true

      const inHeader =
        item.subject.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.overview.toLowerCase().includes(query)

      const inUnits = item.units?.some(
        (unit) =>
          unit.title.toLowerCase().includes(query) ||
          unit.topics.some((topic) => topic.toLowerCase().includes(query)),
      )

      return inHeader || inUnits
    })
  }, [syllabusList, searchQuery, selectedSemester])

  function handleReset() {
    setSearchQuery('')
    setSelectedSemester('All')
  }

  if (loading) {
    return <LoadingState label="Loading course syllabus..." />
  }

  if (error) {
    return (
      <EmptyState
        variant="error"
        title="Unable to load syllabus"
        description={error}
        actionLabel="Try again"
        onAction={reload}
      />
    )
  }

  return (
    <div>
      <PageHeader
        title="Course Syllabus"
        description="Browse semester-wise Computer Science subjects, unit topics, recommended textbooks, and official syllabus PDFs."
        badgeText={`${syllabusList?.length ?? 0} Subjects`}
      />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search by subject, code, or topic..."
        filters={[
          {
            id: 'syllabus-semester',
            label: 'Semester',
            value: selectedSemester,
            options: semesters,
            onChange: setSelectedSemester,
          },
        ]}
        hasActiveFilters={Boolean(searchQuery) || selectedSemester !== 'All'}
        onReset={handleReset}
        resultCount={filteredSyllabus.length}
      />

      {filteredSyllabus.length === 0 ? (
        <EmptyState
          title="No matching syllabus found"
          description="Try clearing the semester filter or searching with another subject keyword."
          actionLabel="Clear filters"
          onAction={handleReset}
        />
      ) : (
        <div className={styles.list}>
          {filteredSyllabus.map((item) => (
            <Card key={item.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.headerMeta}>
                  <div className={styles.badges}>
                    <Badge variant="primary">{item.code}</Badge>
                    <Badge variant="neutral">{item.semester}</Badge>
                    <Badge variant="accent">{item.credits} Credits</Badge>
                  </div>
                  <h2 className={styles.subjectTitle}>{item.subject}</h2>
                  <p className={styles.overview}>{item.overview}</p>
                </div>

                {item.driveUrl && (
                  <div className={styles.pdfActions}>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        setActivePdf({
                          title: `${item.code} — ${item.subject} Syllabus`,
                          driveUrl: item.driveUrl,
                        })
                      }
                    >
                      Preview PDF
                    </Button>
                    <Button
                      href={getDriveDownloadUrl(item.driveUrl)}
                      external
                      variant="outline"
                      size="sm"
                    >
                      Download
                    </Button>
                  </div>
                )}
              </div>

              <div className={styles.unitsGrid}>
                {item.units?.map((unit) => (
                  <section key={unit.unitNumber} className={styles.unitBox}>
                    <h3 className={styles.unitTitle}>
                      Unit {unit.unitNumber}: {unit.title}
                    </h3>
                    <ul className={styles.topicList}>
                      {unit.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>

              {item.referenceBooks?.length > 0 && (
                <div className={styles.booksSection}>
                  <h3 className={styles.booksTitle}>Reference Books</h3>
                  <ul className={styles.booksList}>
                    {item.referenceBooks.map((book) => (
                      <li key={book}>{book}</li>
                    ))}
                  </ul>
                </div>
              )}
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
