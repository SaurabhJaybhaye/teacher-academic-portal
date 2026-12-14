import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import FilterBar from '../components/FilterBar'
import LoadingState from '../components/LoadingState'
import PageHeader from '../components/PageHeader'
import { useAsyncData } from '../hooks/useAsyncData'
import { getProjects } from '../services'
import styles from './Projects.module.css'

const STATUS_VARIANTS = {
  Completed: 'success',
  Featured: 'primary',
  'In Progress': 'warning',
}

/**
 * Showcase of mini-projects and final-year academic project ideas.
 */
export default function Projects() {
  const { data: projects, loading, error, reload } = useAsyncData(getProjects)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedSubject, setSelectedSubject] = useState('All')

  const categories = useMemo(() => {
    if (!projects) return ['All']
    return ['All', ...new Set(projects.map((item) => item.category))]
  }, [projects])

  const subjects = useMemo(() => {
    if (!projects) return ['All']
    return ['All', ...new Set(projects.map((item) => item.subject))]
  }, [projects])

  const filteredProjects = useMemo(() => {
    if (!projects) return []
    const query = searchQuery.trim().toLowerCase()

    return projects.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory
      const matchesSubject =
        selectedSubject === 'All' || item.subject === selectedSubject
      if (!matchesCategory || !matchesSubject) return false
      if (!query) return true

      return (
        item.title.toLowerCase().includes(query) ||
        item.problemStatement.toLowerCase().includes(query) ||
        item.subject.toLowerCase().includes(query) ||
        item.techStack?.some((tech) => tech.toLowerCase().includes(query))
      )
    })
  }, [projects, searchQuery, selectedCategory, selectedSubject])

  function handleReset() {
    setSearchQuery('')
    setSelectedCategory('All')
    setSelectedSubject('All')
  }

  if (loading) {
    return <LoadingState label="Loading project showcase..." />
  }

  if (error) {
    return (
      <EmptyState
        variant="error"
        title="Unable to load projects"
        description={error}
        actionLabel="Try again"
        onAction={reload}
      />
    )
  }

  return (
    <div>
      <PageHeader
        title="Student & Academic Projects"
        description="Mini-projects and final-year capstone ideas with problem statements, technology stacks, and repository links."
        badgeText={`${projects?.length ?? 0} Projects`}
      />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search by project title, problem, or tech stack..."
        filters={[
          {
            id: 'projects-category',
            label: 'Category',
            value: selectedCategory,
            options: categories,
            onChange: setSelectedCategory,
          },
          {
            id: 'projects-subject',
            label: 'Subject',
            value: selectedSubject,
            options: subjects,
            onChange: setSelectedSubject,
          },
        ]}
        hasActiveFilters={
          Boolean(searchQuery) ||
          selectedCategory !== 'All' ||
          selectedSubject !== 'All'
        }
        onReset={handleReset}
        resultCount={filteredProjects.length}
      />

      {filteredProjects.length === 0 ? (
        <EmptyState
          title="No matching projects found"
          description="Try another technology keyword or reset the category and subject filters."
          actionLabel="Clear filters"
          onAction={handleReset}
        />
      ) : (
        <div className={styles.grid}>
          {filteredProjects.map((project) => (
            <Card key={project.id} className={styles.card}>
              <div className={styles.badges}>
                <Badge variant="primary">{project.category}</Badge>
                <Badge variant={STATUS_VARIANTS[project.status] || 'neutral'}>
                  {project.status}
                </Badge>
                <Badge variant="neutral">{project.semester}</Badge>
              </div>

              <h2 className={styles.title}>{project.title}</h2>
              <p className={styles.subject}>{project.subject}</p>

              <div className={styles.block}>
                <h3 className={styles.label}>Problem Statement</h3>
                <p className={styles.text}>{project.problemStatement}</p>
              </div>

              {project.outcomes && (
                <div className={styles.block}>
                  <h3 className={styles.label}>Expected Outcome</h3>
                  <p className={styles.text}>{project.outcomes}</p>
                </div>
              )}

              <div className={styles.techRow}>
                {project.techStack?.map((tech) => (
                  <Badge key={tech} variant="accent">
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className={styles.actions}>
                {project.githubUrl && (
                  <Button href={project.githubUrl} external variant="primary" size="sm">
                    GitHub Repo
                  </Button>
                )}
                {project.demoUrl && (
                  <Button href={project.demoUrl} external variant="outline" size="sm">
                    Live Demo
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
