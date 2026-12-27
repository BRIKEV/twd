import type { HeadConfig } from 'vitepress'

export const SITE_URL = 'https://twd.dev'

// Pages that only exist to redirect (meta refresh) to another page. Keyed by
// the source file, valued by the clean URL path they redirect to. They are kept
// out of the sitemap and their canonical points at the destination, so search
// engines are not asked to index a redirect.
const REDIRECT_STUBS: Record<string, string> = {
  'claude-plugin.md': 'ai-overview',
  'twd-relay.md': 'ai-overview',
  'ai-remote-testing.md': 'ai-overview',
  'tutorial/intro.md': 'tutorial/',
  'tutorial/testing-library-selectors.md': 'tutorial/first-test',
  'tutorial/production-builds.md': 'production-builds',
}

// 'index.md' -> '', 'api/index.md' -> 'api/', 'getting-started.md' -> 'getting-started'
const toCleanPath = (relativePath: string) =>
  relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')

/**
 * The one URL each page should be indexed under. Every page is also reachable
 * as `<path>.html` (and `index.html`), so without a canonical those variants
 * get reported as duplicates.
 */
export const canonicalUrl = (relativePath: string) =>
  `${SITE_URL}/${REDIRECT_STUBS[relativePath] ?? toCleanPath(relativePath)}`

/** True when a sitemap item url (relative or absolute) is a redirect stub. */
export const isRedirectStub = (url: string) => {
  const path = url.replace(SITE_URL, '').replace(/^\//, '')
  return Object.keys(REDIRECT_STUBS).some((file) => toCleanPath(file) === path)
}

// The share card every page gets unless its frontmatter sets `ogImage`.
const DEFAULT_SHARE = {
  title: 'TWD — Frontend tests that run in the browser you develop in',
  description: 'Component and flow tests that run in the browser you develop in, against your real app. Write them yourself or let your AI agent write, run and fix them, and every pull request can get a video per test.',
  twitterDescription: 'Frontend tests that run in the browser you develop in. Write them yourself or let your AI agent do it, and every pull request can get a video per test.',
  image: '/twd-og.png',
  imageAlt: 'TWD: frontend tests that run in the browser you develop in, with the TWD sidebar running tests next to the app',
}

type SeoPageData = {
  relativePath: string
  isNotFound?: boolean
  title?: string
  description?: string
  frontmatter?: Record<string, any>
}

/**
 * Per-page head tags: canonical link, og:url and the share card. A page with
 * `ogImage` (a 1200x630 PNG in docs/public) and `ogImageAlt` in its frontmatter
 * gets its own card, with its own title and description; every other page
 * shares the site's.
 */
export const seoHead = (pageData: SeoPageData): HeadConfig[] => {
  if (pageData.isNotFound) return []
  const url = canonicalUrl(pageData.relativePath)
  const fm = pageData.frontmatter ?? {}
  const own = typeof fm.ogImage === 'string'
  const title = own ? pageData.title ?? fm.title : DEFAULT_SHARE.title
  const description = own ? pageData.description ?? fm.description : DEFAULT_SHARE.description
  const twitterDescription = own ? description : DEFAULT_SHARE.twitterDescription
  const image = `${SITE_URL}${own ? fm.ogImage : DEFAULT_SHARE.image}`
  const imageAlt = own ? fm.ogImageAlt ?? title : DEFAULT_SHARE.imageAlt
  return [
    ['link', { rel: 'canonical', href: url }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { property: 'og:image:alt', content: imageAlt }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:description', content: twitterDescription }],
    ['meta', { name: 'twitter:image', content: image }],
    ['meta', { name: 'twitter:image:alt', content: imageAlt }],
  ]
}
