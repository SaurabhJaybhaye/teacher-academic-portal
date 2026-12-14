import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import Card from '../components/Card'
import CodeBlock from '../components/CodeBlock'
import EmptyState from '../components/EmptyState'
import FilterBar from '../components/FilterBar'
import LoadingState from '../components/LoadingState'
import PageHeader from '../components/PageHeader'
import { useAsyncData } from '../hooks/useAsyncData'
import { getLabManuals } from '../services'
import styles from './LabManuals.module.css'

/**
 * Lab Manuals & Programs page grouped by Subject -> Experiment Number.
 */
export default function LabManuals() {
  const { data: labs, loading, error, reload } = useAsyncData(getLabManuals)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('All')
  const [selectedSemester, setSelectedSemester] = useState('All')

  const subjects = useMemo(() => {
    if (!labs) return ['All']
    return ['All', ...new Set(labs.map((item) => item.subject))]
  }, [labs])

  const semesters = useMemo(() => {
    if (!labs) return ['All']
    return ['All', ...new Set(labs.map((item) => item.semester))]
  }, [labs])

  const groupedLabs = useMemo(() => {
    if (!labs) return []
    const query = searchQuery.trim().toLowerCase()

    const filtered = labs.filter((item) => {
      const matchesSubject =
        selectedSubject === 'All' || item.subject === selectedSubject
      const matchesSemester =
        selectedSemester === 'All' || item.semester === selectedSemester
      if (!matchesSubject || !matchesSemester) return false
      if (!query) return true

      return (
        item.title.toLowerCase().includes(query) ||
        item.aim.toLowerCase().includes(query) ||
        item.subject.toLowerCase().includes(query) ||
        item.language.toLowerCase().includes(query)
      )
    })

    const groupsMap = new Map()
    for (const item of filtered) {
      if (!groupsMap.has(item.subject)) {
        groupsMap.set(item.subject, [])
      }
      groupsMap.get(item.subject).push(item)
    }

    return Array.from(groupsMap.entries()).map(([subject, experiments]) => ({
      subject,
      experiments: experiments.sort(
        (a, b) => a.experimentNumber - b.experimentNumber,
      ),
    }))
  }, [labs, searchQuery, selectedSubject, selectedSemester])

  const filteredCount = useMemo(
    () => groupedLabs.reduce((sum, group) => sum + group.experiments.length, 0),
    [groupedLabs],
  )

  function handleReset() {
    setSearchQuery('')
    setSelectedSubject('All')
    setSelectedSemester('All')
  }

  if (loading) {
    return <LoadingState label="Loading lab manuals..." />
  }

  if (error) {
    return (
      <EmptyState
        variant="error"
        title="Unable to load lab manuals"
        description={error}
        actionLabel="Try again"
        onAction={reload}
      />
    )
  }

  return (
    <div>
      <PageHeader
        title="Lab Manuals & Programs"
        description="Step-by-step lab experiments organized by subject and experiment number with syntax-highlighted source code and sample outputs."
        badgeText={`${labs?.length ?? 0} Experiments`}
      />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search by experiment title, aim, or language..."
        filters={[
          {
            id: 'labs-subject',
            label: 'Subject',
            value: selectedSubject,
            options: subjects,
            onChange: setSelectedSubject,
          },
          {
            id: 'labs-semester',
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
        resultCount={filteredCount}
      />

      {groupedLabs.length === 0 ? (
        <EmptyState
          title="No matching experiments found"
          description="Try resetting your filters or searching for another topic or programming language."
          actionLabel="Clear filters"
          onAction={handleReset}
        />
      ) : (
        <div className={styles.groups}>
          {groupedLabs.map((group) => (
            <section
              key={group.subject}
              aria-label={group.subject}
              className={styles.groupSection}
            >
              <div className={styles.groupHeader}>
                <h2 className={styles.groupTitle}>{group.subject}</h2>
                <Badge variant="neutral">
                  {group.experiments.length}{' '}
                  {group.experiments.length === 1 ? 'Experiment' : 'Experiments'}
                </Badge>
              </div>

              <div className={styles.experimentsList}>
                {group.experiments.map((exp) => (
                  <Card key={exp.id} className={styles.expCard}>
                    <div className={styles.expHeader}>
                      <div className={styles.badges}>
                        <Badge variant="primary">
                          Experiment {String(exp.experimentNumber).padStart(2, '0')}
                        </Badge>
                        <Badge variant="neutral">{exp.semester}</Badge>
                        <Badge variant="accent">{exp.language.toUpperCase()}</Badge>
                      </div>
                      <h3 className={styles.expTitle}>{exp.title}</h3>
                    </div>

                    <div className={styles.section}>
                      <h4 className={styles.label}>Aim</h4>
                      <p className={styles.aim}>{exp.aim}</p>
                    </div>

                    {exp.algorithm?.length > 0 && (
                      <div className={styles.section}>
                        <h4 className={styles.label}>Algorithm / Steps</h4>
                        <ol className={styles.algorithmList}>
                          {exp.algorithm.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    )}

                    <div className={styles.section}>
                      <h4 className={styles.label}>Program Code</h4>
                      <CodeBlock
                        code={exp.code}
                        language={exp.language}
                        title={`Experiment ${exp.experimentNumber}`}
                      />
                    </div>

                    {exp.sampleOutput && (
                      <div className={styles.section}>
                        <h4 className={styles.label}>Sample Output</h4>
                        <pre className={styles.output}>{exp.sampleOutput}</pre>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
