import { Link } from 'react-router-dom'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import LoadingState from '../components/LoadingState'
import { useAsyncData } from '../hooks/useAsyncData'
import { getProfile } from '../services'
import styles from './Home.module.css'

const MODULE_LINKS = [
  {
    to: '/syllabus',
    title: 'Course Syllabus',
    description: 'Semester-wise unit breakdown, reference books, and syllabus PDFs.',
  },
  {
    to: '/labs',
    title: 'Lab Manuals & Programs',
    description: 'Structured experiments with algorithms, syntax-highlighted code, and sample outputs.',
  },
  {
    to: '/notes',
    title: 'Unit-Wise Notes',
    description: 'Curated study notes hosted on Google Drive with instant inline preview.',
  },
  {
    to: '/lectures',
    title: 'Video Lectures',
    description: 'Categorized YouTube lecture playlists with subject and topic filtering.',
  },
  {
    to: '/projects',
    title: 'Student Projects',
    description: 'Mini-projects and final-year ideas with tech stacks and GitHub repositories.',
  },
]

/**
 * Teacher Profile landing page (Home / About).
 */
export default function Home() {
  const { data: profile, loading, error, reload } = useAsyncData(getProfile)

  if (loading) {
    return <LoadingState label="Loading teacher profile..." />
  }

  if (error) {
    return (
      <EmptyState
        variant="error"
        title="Unable to load profile"
        description={error}
        actionLabel="Try again"
        onAction={reload}
      />
    )
  }

  if (!profile) {
    return (
      <EmptyState
        title="Profile not configured"
        description="Teacher profile information is currently unavailable."
      />
    )
  }

  const { contact } = profile

  return (
    <div className={styles.page}>
      <Card as="section" className={styles.heroCard}>
        <div className={styles.heroHeader}>
          <div className={styles.avatar} aria-hidden="true">
            {profile.initials}
          </div>
          <div className={styles.identity}>
            <Badge variant="primary">{profile.department}</Badge>
            <h1 className={styles.name}>{profile.name}</h1>
            <p className={styles.designation}>{profile.designation}</p>
            <p className={styles.institution}>{profile.institution}</p>
          </div>
        </div>

        <p className={styles.tagline}>{profile.tagline}</p>
        <p className={styles.bio}>{profile.bio}</p>

        <div className={styles.contactRow}>
          {contact?.email && (
            <Button href={`mailto:${contact.email}`} variant="primary" size="sm">
              Email: {contact.email}
            </Button>
          )}
          {contact?.github && (
            <Button href={contact.github} external variant="outline" size="sm">
              GitHub
            </Button>
          )}
          {contact?.linkedin && (
            <Button href={contact.linkedin} external variant="outline" size="sm">
              LinkedIn
            </Button>
          )}
          {contact?.youtube && (
            <Button href={contact.youtube} external variant="outline" size="sm">
              YouTube
            </Button>
          )}
        </div>
      </Card>

      <section aria-label="Academic background and schedule" className={styles.infoGrid}>
        <Card>
          <h2 className={styles.sectionTitle}>Subjects Taught</h2>
          <ul className={styles.subjectList}>
            {profile.subjectsTaught?.map((subject) => (
              <li key={subject.id} className={styles.subjectItem}>
                <div className={styles.subjectMeta}>
                  <Badge variant="primary">{subject.code}</Badge>
                  <Badge variant="neutral">{subject.semester}</Badge>
                </div>
                <span className={styles.subjectName}>{subject.name}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className={styles.sectionTitle}>Qualifications</h2>
          <ul className={styles.list}>
            {profile.qualifications?.map((item) => (
              <li key={`${item.degree}-${item.year}`} className={styles.listItem}>
                <strong>{item.degree}</strong>
                <span className={styles.muted}>
                  {item.institution} ({item.year})
                </span>
              </li>
            ))}
          </ul>

          <h3 className={styles.subsectionTitle}>Areas of Interest</h3>
          <div className={styles.tagGroup}>
            {profile.researchInterests?.map((interest) => (
              <Badge key={interest} variant="accent">
                {interest}
              </Badge>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className={styles.sectionTitle}>Office Hours</h2>
          <ul className={styles.list}>
            {profile.officeHours?.map((slot) => (
              <li key={`${slot.day}-${slot.time}`} className={styles.listItem}>
                <strong>{slot.day}</strong>
                <span className={styles.muted}>{slot.time}</span>
                <span className={styles.muted}>{slot.location}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section aria-labelledby="resources-heading" className={styles.modulesSection}>
        <h2 id="resources-heading" className={styles.modulesHeading}>
          Academic Resources
        </h2>
        <div className={styles.modulesGrid}>
          {MODULE_LINKS.map((module) => (
            <Link key={module.to} to={module.to} className={styles.moduleLink}>
              <Card className={styles.moduleCard}>
                <h3 className={styles.moduleTitle}>{module.title}</h3>
                <p className={styles.moduleDesc}>{module.description}</p>
                <span className={styles.moduleCta}>Explore &rarr;</span>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
