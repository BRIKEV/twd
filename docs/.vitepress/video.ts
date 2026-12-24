import type { HeadConfig, PageData } from 'vitepress'
import { SITE_URL } from './seo'

// Google shows a video in its results only when the video is the main content
// of its page, so each one has a page of its own in docs/videos. Everything
// Google needs comes from that page's frontmatter.
type Video = {
  src: string
  poster: string
  /** Seconds. */
  duration: number
  /** ISO 8601 with a timezone. */
  uploaded: string
}

/** Video sitemap entries by page path. Pages render before the sitemap, so it is complete by then. */
export const videoSitemap: Record<string, object[]> = {}

/** The VideoObject of a watch page. Other pages get nothing. */
export const videoHead = ({ relativePath, title, description, frontmatter }: PageData): HeadConfig[] => {
  const video: Video | undefined = frontmatter.video
  if (!video) return []

  const thumbnail = SITE_URL + video.poster
  const file = SITE_URL + video.src
  videoSitemap[relativePath.replace(/\.md$/, '')] = [{
    title,
    description,
    thumbnail_loc: thumbnail,
    content_loc: file,
    duration: video.duration,
    publication_date: video.uploaded,
  }]
  return [['script', { type: 'application/ld+json' }, JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: title,
    description,
    thumbnailUrl: thumbnail,
    uploadDate: video.uploaded,
    duration: `PT${video.duration}S`,
    contentUrl: file,
    creator: { '@type': 'Person', name: 'Kevin Martínez', url: 'https://github.com/kevinccbsg' },
  })]]
}
