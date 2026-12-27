import { defineConfig, type HeadConfig } from 'vitepress'
import { SITE_URL, isRedirectStub, seoHead } from './seo'
import { videoHead, videoSitemap } from './video'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "TWD",
  description: "In-browser frontend testing for React, Vue, Angular, Solid, Nuxt, HTMX and vanilla JS. Runs in your real browser via Vite, Webpack, or a CDN.",
  base: '/',
  cleanUrls: true,
  sitemap: {
    hostname: SITE_URL,
    // Redirect stubs are not pages to index, so they stay out of the sitemap.
    transformItems: (items) => items
      .filter((item) => !isRedirectStub(item.url))
      .map((item) => videoSitemap[item.url] ? { ...item, video: videoSitemap[item.url] } : item)
  },
  appearance: { initialValue: 'dark' },
  head: [
    // Favicon and app icons
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    
    // SEO Meta Tags
    ['meta', { name: 'keywords', content: 'testing, deterministic, twd-cli, headless-testing, claude-code, ai-coding-agent, agent-skills, pr-recording, test-recording, browser-validation, ai-testing, ai-agent, react, vue, angular, solidjs, nuxt, react-router, htmx, vanilla-js, javascript, typescript, twd, test-while-developing, browser-testing, mock-service-worker, vite, webpack, cdn, esm, contract-testing, openapi, code-coverage, component-testing, unit-testing, jsdom, testing-library, browser-component-tests' }],

    // Open Graph Tags
    ['meta', { property: 'og:type', content: 'website' }],
    // og:url, og:title, og:description and og:image (and their twitter: twins)
    // are emitted per page in transformHead, see ./seo
    ['meta', { property: 'og:site_name', content: 'TWD' }],
    ['meta', { property: 'og:image:type', content: 'image/png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],

    // Twitter Card Tags
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],

    // Additional Meta Tags (TWD brand: darker teal for light theme)
    ['meta', { name: 'theme-color', content: '#123956' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],

    // Umami analytics (cookieless, EU region)
    ['script', { defer: '', src: 'https://cloud.umami.is/script.js', 'data-website-id': '3d4e6e8c-3498-4652-8a3b-f49a734004c8' }],

    // Structured data (SoftwareApplication) for rich search results
    ['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'TWD (Test While Developing)',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      description: 'In-browser frontend testing for React, Vue, Angular, Solid, Nuxt, HTMX and vanilla JS. Runs in your real browser via Vite, Webpack, or a CDN.',
      url: 'https://twd.dev/',
      author: { '@type': 'Organization', name: 'BRIKEV', url: 'https://github.com/BRIKEV' },
      license: 'https://opensource.org/licenses/MIT',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
    })]
  ],
  transformHead({ pageData }) {
    // Canonical link + og:url for every page (see ./seo)
    const head: HeadConfig[] = seoHead(pageData)
    head.push(...videoHead(pageData))
    return head
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Core Concepts', link: '/getting-started' },
      { text: 'AI agents', link: '/ai-overview' },
      { text: 'API Reference', link: '/api/' },
      { text: 'Live tour', link: 'https://try.twd.dev' }
    ],

    sidebar: [
      {
        text: 'Core Concepts',
        items: [
          { text: 'Getting Started', link: '/getting-started' },
          { text: 'Writing Tests', link: '/writing-tests' },
          { text: 'API Mocking', link: '/api-mocking' },
          { text: 'Component Testing', link: '/component-testing' },
          { text: 'Component Mocking', link: '/component-mocking' },
          { text: 'Module Mocking', link: '/module-mocking' },
          { text: 'Responsive Testing', link: '/responsive-testing' },
          { text: 'Linting', link: '/linting' },
          { text: 'Theming', link: '/theming' },
          { text: 'CI Execution', link: '/ci-execution' },
          { text: 'CI Troubleshooting', link: '/ci-troubleshooting' },
          { text: 'Recording Runs', link: '/recording' },
          { text: 'Memory Report', link: '/memory' },
          { text: 'Coverage', link: '/coverage' },
          { text: 'Contract Testing Setup', link: '/contract-testing-setup' },
          { text: 'Production Builds', link: '/production-builds' },
          { text: 'Framework Integration', link: '/frameworks' },
          { text: 'Testing Library', link: '/testing-library' },
          { text: 'Sharding (beta)', link: '/sharding' },
          { text: 'Layout Snapshots (beta)', link: '/layout-snapshots' },
        ]
      },
      {
        text: 'AI agents',
        items: [
          { text: 'Get started', link: '/ai-overview' },
          { text: 'Project setup', link: '/twd-ai/setup' },
          { text: 'Writing & running tests', link: '/twd-ai/writing-tests' },
          { text: 'CI setup', link: '/twd-ai/ci-setup' },
          { text: 'How the skills are tested', link: '/twd-ai/evals' },
          { text: 'Context & prompts', link: '/agents' },
        ]
      },
      {
        text: 'Philosophy',
        items: [
          { text: 'TWD Manifesto', link: '/twd-manifesto' },
          { text: 'Why Test While Developing', link: '/motivation' },
          { text: 'Where TWD Fits', link: '/testing-trophy' },
          { text: 'TWD vs Playwright, Cypress, Vitest', link: '/twd-vs-playwright-cypress-vitest' },
        ]
      },
      {
        text: 'Community',
        items: [
          { text: 'Community & Examples', link: '/community' },
          { text: 'Videos', link: '/videos/' },
          { text: 'Support', link: '/support' },
          { text: 'Accessibility Statement', link: '/accessibility-statement' },
        ]
      },
      {
        text: 'Tutorial',
        items: [
          { text: 'Overview', link: '/tutorial/' },
          { text: '1. Install TWD', link: '/tutorial/installation' },
          { text: '2. Your First Test', link: '/tutorial/first-test' },
          { text: '3. Run in the Terminal', link: '/tutorial/headless' },
          { text: '4. Mock the API', link: '/tutorial/api-mocking' },
          { text: '5. Linter', link: '/tutorial/linting' },
          { text: '6. Code Coverage', link: '/tutorial/coverage' },
          { text: '7. GitHub Actions', link: '/tutorial/ci-integration' },
          { text: '8. Pull Request Videos', link: '/tutorial/record-pr' },
          { text: '9. Module Mocking', link: '/tutorial/module-mocking' },
          { text: '10. Component Mocking', link: '/tutorial/component-mocking' },
          { text: '11. Memory Leaks', link: '/tutorial/memory' },
          { text: '12. AI Agents', link: '/tutorial/ai' },
        ]
      },
      {
        text: 'API Reference',
        items: [
          { text: 'Overview', link: '/api/' },
          { text: 'Test Functions', link: '/api/test-functions' },
          { text: 'TWD Commands', link: '/api/twd-commands' },
          { text: 'Assertions', link: '/api/assertions' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/BRIKEV/twd' },
      { icon: 'npm', link: 'https://www.npmjs.com/package/twd-js' },
      { icon: 'youtube', link: 'https://www.youtube.com/@twd-dev/videos' }
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 BRIKEV'
    },

    search: {
      provider: 'local'
    }
  }
})
