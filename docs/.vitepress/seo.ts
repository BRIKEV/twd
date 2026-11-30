import type { HeadConfig } from 'vitepress'

export const SITE_URL = 'https://twd.dev'

// Pages that only exist to redirect (meta refresh) to another page. Keyed by
// the source file, valued by the clean URL path they redirect to. They are kept
// out of the sitemap and their canonical points at the destination, so search
// engines are not asked to index a redirect.
const REDIRECT_STUBS: Record<string, string> = {
  'claude-plugin.md': 'ai-overview',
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

/** Per-page head tags: canonical link and the matching og:url. */
export const seoHead = (pageData: { relativePath: string; isNotFound?: boolean }): HeadConfig[] => {
  if (pageData.isNotFound) return []
  const url = canonicalUrl(pageData.relativePath)
  return [
    ['link', { rel: 'canonical', href: url }],
    ['meta', { property: 'og:url', content: url }],
  ]
}
