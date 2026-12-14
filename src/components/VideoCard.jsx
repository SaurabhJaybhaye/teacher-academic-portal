import { getYouTubeEmbedUrl } from '../utils/youtubeHelper'
import Badge from './Badge'
import Button from './Button'
import Card from './Card'
import styles from './VideoCard.module.css'

/**
 * Responsive 16:9 YouTube lecture card with lazy-loaded iframe.
 *
 * @param {{ video: { id: string, title: string, subject: string, semester: string, playlist: string, duration: string, description: string, youtubeUrl: string } }} props
 */
export default function VideoCard({ video }) {
  const embedUrl = getYouTubeEmbedUrl(video.youtubeUrl)

  return (
    <Card className={styles.card} padded={false}>
      <div className={styles.playerWrapper}>
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={video.title}
            className={styles.iframe}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className={styles.playerFallback}>Video preview unavailable</div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.badges}>
          <Badge variant="primary">{video.subject}</Badge>
          <Badge variant="accent">{video.playlist}</Badge>
          {video.duration && <Badge variant="neutral">{video.duration}</Badge>}
        </div>

        <h2 className={styles.title}>{video.title}</h2>
        <p className={styles.description}>{video.description}</p>

        <div className={styles.footer}>
          <span className={styles.semester}>{video.semester}</span>
          <Button href={video.youtubeUrl} external variant="outline" size="sm">
            Watch on YouTube
          </Button>
        </div>
      </div>
    </Card>
  )
}
