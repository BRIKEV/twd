<script setup>
import { ref, onMounted } from 'vue'
import ThesisBanner from './ThesisBanner.vue'
import AppStories from './AppStories.vue'
import AgentRun from './AgentRun.vue'
import InstallCommand from './InstallCommand.vue'
import RecordReview from './RecordReview.vue'

const loaded = ref(false)

// Quick start tabs: the hand-written install first, agent paths after it.
const quickStartTabs = [
  { id: 'manual', label: 'By hand' },
  { id: 'claude', label: 'Claude Code' },
  { id: 'agents', label: 'Other agents' },
]
const quickStartTab = ref('manual')

function onTabKey(event, index) {
  const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
  if (!step) return
  event.preventDefault()
  const next = quickStartTabs[(index + step + quickStartTabs.length) % quickStartTabs.length]
  quickStartTab.value = next.id
  document.getElementById(`qs-tab-${next.id}`)?.focus()
}

onMounted(() => {
  requestAnimationFrame(() => { loaded.value = true })
})

// CI test step for the 209 tests of twd-backoffice-example, median of every green run.
// Source: the README of BRIKEV/twd-backoffice-example (bars relative to the slowest).
const benchRows = [
  { tool: 'Vitest', time: '36 s', pct: 11, note: 'jsdom, 204 of 209 cases' },
  { tool: 'Vitest Browser Mode', time: '44 s', pct: 13, note: 'Chromium, all 209' },
  { tool: 'TWD', time: '58 s', pct: 17, note: 'Chrome, all 209' },
  { tool: 'Cypress', time: '4 min 57 s', pct: 88, note: 'Chrome, all 209' },
  { tool: 'Playwright', time: '5 min 37 s', pct: 100, note: 'Chrome, all 209' },
]

// Numbers from run 50528821682 of twd-backoffice-example (TWD Tests workflow).
const checks = [
  {
    name: 'Tests',
    result: '209 passed',
    text: 'Does the app still work? A failed test fails the job, and the report shows which one and why.',
    link: 'Run it in CI',
    href: '/ci-execution',
  },
  {
    name: 'API contracts',
    result: '669 mocks checked, 0 errors',
    text: 'Do the mocks still match the API? Each one is checked against your OpenAPI spec, so a missing or renamed field can fail the run.',
    link: 'Contract testing',
    href: '/contract-testing',
  },
  {
    name: 'Coverage',
    result: '97.9 % of lines',
    text: 'Which code did no test run? The same run collects it, once your app is instrumented with Istanbul.',
    link: 'Set up coverage',
    href: '/coverage',
  },
]

const faqs = [
  {
    q: 'What does TWD cost?',
    a: 'Nothing. twd-js, twd-cli, twd-lint and the twd-ai skills are MIT licensed, with no paid features and no usage limits.'
  },
  {
    q: 'How is this different from Playwright or Cypress?',
    a: 'TWD validates your frontend UI logic with mocked boundaries. Playwright and Cypress validate that your systems work together end to end. They complement each other: TWD for fast deterministic feedback while you develop, end-to-end tests for full integration in CI. In a public benchmark with the same 209 integration tests on one app, TWD ran them in about a minute in CI and Playwright and Cypress in about 5, with the same coverage. The full comparison is at twd.dev/twd-vs-playwright-cypress-vitest.'
  },
  {
    q: 'When should I not use TWD?',
    a: 'To check that your services work together: TWD mocks the requests, so keep a few end-to-end tests for that. If you need Firefox or Safari in CI: headless runs use Chrome only. With the Next.js App Router: the server owns the rendering there. And if you want a clean page for every test: tests share one loaded app, which makes them fast, but you reset your own state between them.'
  },
  {
    q: 'Is TWD fast enough for a large suite?',
    a: 'In the public benchmark, 209 integration tests of a back-office app run in 58 s in GitHub Actions and 51 s on a laptop, in a real Chrome. Vitest with jsdom was faster, 36 s in CI, but it never opens a browser and could not run the 5 cases that need real layout or a canvas. TWD runs the tests inside the app that is already loaded, so the app boots once instead of once per test.'
  },
  {
    q: 'How is this different from Vitest Browser Mode?',
    a: 'Vitest Browser Mode mounts your component in a purpose-built harness page. TWD runs inside your actual dev server, so both styles are available: drive the whole app through its real routes, or call Testing Library render() to mount a single component. Either way the providers, router and network around it are the real ones, and both run in the same session under one coverage report. In the public benchmark, Browser Mode ran the same 209 tests in 44 s in CI, next to TWD\'s 58 s.'
  },
  {
    q: 'Do I have to drop my Vitest tests?',
    a: 'No, but you can. A test for a pure function, a reducer or a formatter runs in TWD too, so the whole frontend can live in one runner and one sidebar. Moving one means switching to TWD\'s describe, it and expect, and replacing any vi.mock with Sinon. The ones worth moving first are the component tests where you had to mock a hook, a context or a component from your own src/ just to get the component to render, because there the stub sits between your assertion and the behaviour you meant to check.'
  },
  {
    q: 'Does this replace Testing Library?',
    a: 'No. TWD uses Testing Library under the hood. screenDom is a scoped wrapper around Testing Library queries, so you get the same semantic selectors. TWD adds the runner, the sidebar and the mocking layer on top.'
  },
  {
    q: 'What frameworks are supported?',
    a: 'Any frontend that renders in the browser: SPAs like React, Vue, Angular and Solid; hydrated SSR like React Router and Nuxt; Astro islands; and no-build projects like HTMX and vanilla JS via a CDN. On Vite, Webpack, or no bundler at all. The one setup TWD does not target is where the server owns rendering, as with React Server Components in the Next.js App Router, since there is no explicit browser boundary to test there yet.'
  },
  {
    q: 'Can AI actually write good tests?',
    a: 'The twd-ai skills do more than generate test files. The agent runs them, reads real failures and fixes them, and every skill is checked by evals that run the same task with and without it. The tests execute in a real browser against your real app, so a pass means something. twd-cli runs them headlessly and prints one structured summary rather than screenshots or DOM snapshots, which keeps token usage well below tools like Playwright MCP.'
  },
  {
    q: 'How does the record label work?',
    a: 'It is a GitHub Action that ships with twd-cli. Put a record label on a pull request and a job records the tests that branch added or changed, one clip per test, then uploads them as an artifact your workflow links from a comment. It runs as a separate job from the one that gates the pull request, so a recording can never cost you the run that matters.'
  },
  {
    q: 'Does TWD code ship to production?',
    a: 'No. All TWD imports are guarded by import.meta.env.DEV. Nothing reaches your production bundle.'
  }
]
</script>

<template>
  <div class="home-page" :class="{ 'is-loaded': loaded }">
    <!-- Navigation -->
    <header class="home-nav hp-container">
      <nav aria-label="Main navigation">
        <a href="/" class="nav-brand" aria-label="TWD home">
          <span class="nav-brand-mark">TWD</span>
        </a>
        <div class="nav-links">
          <a href="/getting-started">Docs</a>
          <a href="/community#example-repositories">Examples</a>
          <a href="https://try.twd.dev" class="nav-live-tour" data-umami-event="home_nav_live_tour">Live tour</a>
          <a href="https://github.com/BRIKEV/twd" target="_blank" rel="noopener" class="nav-github">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
            <span class="nav-github-text">GitHub</span>
            <span class="visually-hidden">(opens in new tab)</span>
          </a>
        </div>
      </nav>
    </header>

    <main>
      <!-- Hero -->
      <section class="hero hp-container">
        <div class="hero-grid">
          <div class="hero-content">
            <a
              href="https://github.com/BRIKEV/twd"
              target="_blank"
              rel="noopener"
              class="hero-oss"
              data-umami-event="home_hero_open_source"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
              <span>Open source, MIT license</span>
              <span class="visually-hidden">(opens in new tab)</span>
            </a>
            <h1 class="hero-headline">
              <span class="hero-line hero-line--1">Frontend tests that</span>
              <span class="hero-line hero-line--2">run in the browser</span>
              <span class="hero-line hero-line--3">you develop in.</span>
            </h1>
            <p class="hero-sub">
              TWD adds a sidebar to your dev server. Press play on a test and watch it drive your
              real app, with its real routes and state. The same tests run headlessly in CI.
            </p>
            <div class="hero-actions">
              <a href="/getting-started" class="btn btn-brand" data-umami-event="home_hero_get_started">
                <span>Get started</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </a>
              <InstallCommand umami-event="home_hero_copy_install" />
            </div>
            <p class="hero-note">
              <a href="https://try.twd.dev" class="hero-note-link" data-umami-event="home_hero_live_tour">
                See it run: take the live tour →
              </a>
            </p>
          </div>
          <div class="code-block hero-code">
            <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">order-form.twd.test.ts</span></div>
            <pre tabindex="0"><code><span class="hl-keyword">import</span> { twd, screenDom, userEvent } <span class="hl-keyword">from</span> <span class="hl-string">'twd-js'</span>
<span class="hl-keyword">import</span> { describe, it } <span class="hl-keyword">from</span> <span class="hl-string">'twd-js/runner'</span>

describe(<span class="hl-string">'Order form'</span>, () => {
  it(<span class="hl-string">'creates an order'</span>, <span class="hl-keyword">async</span> () => {
    <span class="hl-keyword">await</span> twd.mockRequest(<span class="hl-string">'createOrder'</span>, {
      <span class="hl-prop">method</span>: <span class="hl-string">'POST'</span>,
      <span class="hl-prop">url</span>: <span class="hl-string">'/api/orders'</span>,
      <span class="hl-prop">response</span>: { <span class="hl-prop">id</span>: <span class="hl-num">1033</span> },
      <span class="hl-prop">status</span>: <span class="hl-num">201</span>,
    })
    <span class="hl-keyword">await</span> twd.visit(<span class="hl-string">'/orders/new'</span>)

    <span class="hl-keyword">const</span> product = <span class="hl-keyword">await</span> screenDom.findByLabelText(<span class="hl-string">'Product'</span>)
    <span class="hl-keyword">await</span> userEvent.type(product, <span class="hl-string">'USB-C dock'</span>)
    <span class="hl-keyword">await</span> userEvent.click(screenDom.getByText(<span class="hl-string">'Create order'</span>))

    <span class="hl-keyword">const</span> toast = <span class="hl-keyword">await</span> screenDom.findByText(<span class="hl-string">'ORD-1033 created'</span>)
    twd.should(toast, <span class="hl-string">'be.visible'</span>)
  })
})</code></pre>
          </div>
        </div>
      </section>

      <!-- Stories -->
      <section class="app-stories hp-container" aria-labelledby="stories-heading">
        <h2 id="stories-heading" class="section-title">Your tests are the stories of your app</h2>
        <p class="section-sub">
          Similar to what Storybook does for your components, TWD does for the whole app: run a test
          and the app stays in that state, with its real routes and data flow. Click one to
          watch it run at full speed.
        </p>

        <AppStories />
      </section>

      <!-- Review with your eyes -->
      <section class="review hp-container" aria-labelledby="review-heading">
        <h2 id="review-heading" class="section-title">TWD helps you review pull requests</h2>
        <p class="section-sub">
          One run in CI answers three questions about a change. This is what it says for a
          back-office app with 209 tests:
        </p>

        <ul class="checks">
          <li v-for="check in checks" :key="check.name" class="check">
            <svg class="check-icon" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <h3 class="check-name">{{ check.name }}</h3>
            <p class="check-result">{{ check.result }}</p>
            <p class="check-text">{{ check.text }} <a :href="check.href">{{ check.link }}</a></p>
          </li>
        </ul>

        <h3 class="review-videos-title">Tests become videos in the pull request</h3>
        <p class="section-sub">
          Add a <code>record</code> label, and a separate job records the tests the branch added or
          changed, then comments the link. Reviewers see the change without checking out the branch.
        </p>

        <RecordReview />

        <ul class="link-list">
          <li><a href="/recording#recording-in-ci" data-umami-event="home_review_record_docs">Set up the record job in CI</a></li>
          <li><a href="https://github.com/BRIKEV/twd-vue-example/pull/3#issuecomment-5598910647" target="_blank" rel="noopener" data-umami-event="home_review_real_comment">See the comment on a real pull request<span class="visually-hidden"> (opens in new tab)</span></a></li>
        </ul>
      </section>

      <!-- Benchmark -->
      <section class="bench hp-container" aria-labelledby="bench-heading">
        <h2 id="bench-heading" class="section-title">The same tests run in CI</h2>
        <p class="section-sub">
          <code>npx twd-cli run</code> opens your app in headless Chrome, runs every test and fails
          the job if one fails. To compare its speed, we wrote the 209 tests of that app in five
          tools, with the API mocked and no retries. Median time of the CI test step:
        </p>

        <ul class="bench-bars" aria-label="CI test step for the 209 tests">
          <li v-for="row in benchRows" :key="row.tool" class="bench-row" :class="{ 'is-twd': row.tool === 'TWD' }">
            <span class="bench-tool">{{ row.tool }}</span>
            <span class="bench-track"><span class="bench-bar" :style="{ width: row.pct + '%' }"></span></span>
            <span class="bench-time">{{ row.time }}</span>
            <span class="bench-note">{{ row.note }}</span>
          </li>
        </ul>

        <div class="review-points">
          <p>
            <strong>A real browser in about a minute.</strong> Every case runs in Chrome against the
            real app, and you can watch or replay any of them from the sidebar.
          </p>
          <p>
            <strong>Every line is public.</strong> The app, the five suites and the CI workflows are
            on GitHub, ready for anyone to review or improve.
          </p>
          <p>
            <strong>One tab, one test after another.</strong> No test starts from a clean page, so
            each one resets its own state. Against a production build, Playwright with 5 workers
            takes about 40 s and TWD 44 s.
          </p>
        </div>

        <ul class="link-list">
          <li><a href="/twd-vs-playwright-cypress-vitest" data-umami-event="home_bench_comparison">Read the full comparison</a></li>
          <li><a href="https://github.com/BRIKEV/twd-backoffice-example" target="_blank" rel="noopener" data-umami-event="home_bench_repo">See the repo<span class="visually-hidden"> (opens in new tab)</span></a></li>
        </ul>
      </section>

      <!-- AI agent loop -->
      <section class="agent-loop hp-container" aria-labelledby="agent-loop-heading">
        <div class="agent-grid">
          <div class="agent-intro">
            <h2 id="agent-loop-heading" class="section-title">An AI agent can run them too</h2>
            <p class="section-sub">
              twd-cli prints what failed as plain text. That is enough for an agent to write a test,
              run it against your app and fix what breaks, with no screenshots. The twd-ai skills
              teach it how.
            </p>
            <ul class="link-list">
              <li><a href="/ai-overview">Get started with AI agents</a></li>
              <li><a href="/ci-execution">Run the suite headlessly with twd-cli</a></li>
            </ul>
          </div>
          <div class="agent-visual">
            <AgentRun />
          </div>
        </div>
      </section>

      <!-- Quick Start -->
      <section class="quick-start hp-container" aria-labelledby="quick-start-heading">
        <div class="quick-start-grid">
          <div class="quick-start-intro">
            <h2 id="quick-start-heading" class="section-title">Add it to your project</h2>
            <p class="section-sub">
              On Vite or Vite+, install one package, add the plugin and write a test next to your
              code. If you work with an AI agent, it can do the setup for you.
            </p>
            <p class="quick-start-frameworks">
              Works with React, Vue, Angular, Solid, Astro, Nuxt, HTMX and vanilla JS. Angular,
              Webpack and CDN projects have their own setup.
            </p>
            <ul class="link-list">
              <li><a href="/getting-started">Getting started guide</a></li>
              <li><a href="/frameworks">Setup for your framework</a></li>
              <li><a href="/ai-overview">Setup with an AI agent</a></li>
            </ul>
          </div>

          <div class="qs-tabs-wrap">
            <div class="qs-tabs" role="tablist" aria-label="How to get started">
              <button
                v-for="(tab, index) in quickStartTabs"
                :id="`qs-tab-${tab.id}`"
                :key="tab.id"
                type="button"
                role="tab"
                class="qs-tab"
                :class="{ 'is-active': quickStartTab === tab.id }"
                :aria-selected="quickStartTab === tab.id"
                :aria-controls="`qs-panel-${tab.id}`"
                :tabindex="quickStartTab === tab.id ? 0 : -1"
                :data-umami-event="`home_quick_start_tab_${tab.id}`"
                @click="quickStartTab = tab.id"
                @keydown="onTabKey($event, index)"
              >
                {{ tab.label }}
              </button>
            </div>

            <div
              v-show="quickStartTab === 'claude'"
              id="qs-panel-claude"
              role="tabpanel"
              aria-labelledby="qs-tab-claude"
            >
              <ol class="steps">
                <li class="step">
                  <div class="step-marker" aria-hidden="true">
                    <span class="step-number">1</span>
                    <span class="step-line"></span>
                  </div>
                  <div class="step-content">
                    <h3 class="step-title">Install the plugin</h3>
                    <div class="code-block">
                      <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">terminal</span></div>
                      <pre tabindex="0"><code>claude plugin marketplace add BRIKEV/twd-ai
claude plugin install twd@twd-ai</code></pre>
                    </div>
                  </div>
                </li>
                <li class="step">
                  <div class="step-marker" aria-hidden="true">
                    <span class="step-number">2</span>
                    <span class="step-line"></span>
                  </div>
                  <div class="step-content">
                    <h3 class="step-title">Set up your project</h3>
                    <div class="code-block code-block--compact">
                      <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">claude code</span></div>
                      <pre tabindex="0"><code>/twd:twd-setup</code></pre>
                    </div>
                    <p class="step-desc">
                      Detects your stack, installs twd-js and twd-cli, and wires the Vite plugin.
                    </p>
                  </div>
                </li>
                <li class="step step--last">
                  <div class="step-marker" aria-hidden="true">
                    <span class="step-number">3</span>
                  </div>
                  <div class="step-content">
                    <h3 class="step-title">Ask for tests</h3>
                    <div class="code-block code-block--compact">
                      <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">terminal</span></div>
                      <pre tabindex="0"><code>npm run dev</code></pre>
                    </div>
                    <div class="code-block code-block--compact">
                      <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">your agent</span></div>
                      <pre tabindex="0"><code>Write tests for the checkout page</code></pre>
                    </div>
                    <p class="step-desc">
                      The agent writes the tests, runs them headlessly with twd-cli against your
                      dev server, fixes what fails and re-runs until green.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div
              v-show="quickStartTab === 'agents'"
              id="qs-panel-agents"
              role="tabpanel"
              aria-labelledby="qs-tab-agents"
            >
              <ol class="steps">
                <li class="step">
                  <div class="step-marker" aria-hidden="true">
                    <span class="step-number">1</span>
                    <span class="step-line"></span>
                  </div>
                  <div class="step-content">
                    <h3 class="step-title">Add the skills</h3>
                    <div class="code-block code-block--compact">
                      <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">terminal</span></div>
                      <pre tabindex="0"><code>npx skills add BRIKEV/twd-ai</code></pre>
                    </div>
                    <p class="step-desc">
                      Cursor, Copilot, Windsurf, Codex and any agent that reads Agent Skills. Also listed in
                      the <a href="https://grok-build.directory/plugins/twd-test-while-developing" target="_blank" rel="noopener">Grok Build Directory</a>.
                    </p>
                  </div>
                </li>
                <li class="step">
                  <div class="step-marker" aria-hidden="true">
                    <span class="step-number">2</span>
                    <span class="step-line"></span>
                  </div>
                  <div class="step-content">
                    <h3 class="step-title">Run the setup skill</h3>
                    <div class="code-block code-block--compact">
                      <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">your agent</span></div>
                      <pre tabindex="0"><code>/twd-setup</code></pre>
                    </div>
                    <p class="step-desc">
                      Detects your stack, installs twd-js and twd-cli, and wires the Vite plugin.
                    </p>
                  </div>
                </li>
                <li class="step step--last">
                  <div class="step-marker" aria-hidden="true">
                    <span class="step-number">3</span>
                  </div>
                  <div class="step-content">
                    <h3 class="step-title">Ask for tests</h3>
                    <div class="code-block code-block--compact">
                      <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">terminal</span></div>
                      <pre tabindex="0"><code>npm run dev</code></pre>
                    </div>
                    <div class="code-block code-block--compact">
                      <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">your agent</span></div>
                      <pre tabindex="0"><code>Write tests for the checkout page</code></pre>
                    </div>
                    <p class="step-desc">
                      The agent writes the tests, runs them headlessly with twd-cli against your
                      dev server, fixes what fails and re-runs until green.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

              <div
                v-show="quickStartTab === 'manual'"
                id="qs-panel-manual"
                role="tabpanel"
                aria-labelledby="qs-tab-manual"
              >
              <ol class="steps">
              <li class="step">
                <div class="step-marker" aria-hidden="true">
                  <span class="step-number">1</span>
                  <span class="step-line"></span>
                </div>
                <div class="step-content">
                  <h3 class="step-title">Install and add the Vite plugin</h3>
                  <div class="code-block">
                    <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">terminal</span></div>
                    <pre tabindex="0"><code>npm install --save-dev twd-js</code></pre>
                  </div>
                  <div class="code-block">
                    <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">vite.config.ts</span></div>
                    <pre tabindex="0"><code><span class="hl-keyword">import</span> { defineConfig } <span class="hl-keyword">from</span> <span class="hl-string">'vite'</span>;
<span class="hl-keyword">import</span> { twd } <span class="hl-keyword">from</span> <span class="hl-string">'twd-js/vite-plugin'</span>;

<span class="hl-keyword">export default</span> <span class="hl-func">defineConfig</span>({
  <span class="hl-prop">plugins</span>: [<span class="hl-func">twd</span>({ <span class="hl-prop">open</span>: <span class="hl-keyword">true</span> })],
});</code></pre>
                  </div>
                </div>
              </li>

              <li class="step">
                <div class="step-marker" aria-hidden="true">
                  <span class="step-number">2</span>
                  <span class="step-line"></span>
                </div>
                <div class="step-content">
                  <h3 class="step-title">Write a test</h3>
                  <div class="code-block">
                    <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">src/App.twd.test.ts</span></div>
                    <pre tabindex="0"><code><span class="hl-keyword">import</span> { twd, userEvent, screenDom } <span class="hl-keyword">from</span> <span class="hl-string">"twd-js"</span>;
<span class="hl-keyword">import</span> { describe, it } <span class="hl-keyword">from</span> <span class="hl-string">"twd-js/runner"</span>;

<span class="hl-func">describe</span>(<span class="hl-string">"App"</span>, () => {
  <span class="hl-func">it</span>(<span class="hl-string">"should render the heading"</span>, <span class="hl-keyword">async</span> () => {
    <span class="hl-keyword">await</span> twd.<span class="hl-func">visit</span>(<span class="hl-string">"/"</span>);
    <span class="hl-keyword">const</span> heading = <span class="hl-keyword">await</span> screenDom.<span class="hl-func">findByRole</span>(<span class="hl-string">"heading"</span>, { <span class="hl-prop">level</span>: <span class="hl-num">1</span> });
    twd.<span class="hl-func">should</span>(heading, <span class="hl-string">"be.visible"</span>);
  });
});</code></pre>
                  </div>
                </div>
              </li>

              <li class="step step--last">
                <div class="step-marker" aria-hidden="true">
                  <span class="step-number">3</span>
                </div>
                <div class="step-content">
                  <h3 class="step-title">Run your dev server</h3>
                  <div class="code-block code-block--compact">
                    <div class="code-header"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span><span class="code-filename">terminal</span></div>
                    <pre tabindex="0"><code>npm run dev</code></pre>
                  </div>
                  <p class="step-desc">
                    The sidebar appears next to your app. Press play on any test and watch it run
                    against the page you are building.
                  </p>
                </div>
              </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="faq hp-container" aria-labelledby="faq-heading">
        <div class="faq-grid">
          <h2 id="faq-heading" class="section-title">Questions</h2>
          <div class="faq-list">
            <details v-for="faq in faqs" :key="faq.q" class="faq-item">
              <summary class="faq-question">
                <span>{{ faq.q }}</span>
                <span class="faq-marker" aria-hidden="true"></span>
              </summary>
              <p class="faq-answer">{{ faq.a }}</p>
            </details>
          </div>
        </div>
      </section>

      <!-- Closing -->
      <section class="closing hp-container">
        <ThesisBanner size="md" />
        <a href="/twd-manifesto" class="closing-link">Read the manifesto<span class="visually-hidden"> on testing philosophy</span></a>
        <div class="closing-actions">
          <InstallCommand umami-event="home_closing_copy_install" />
          <a href="/getting-started" class="btn btn-brand" data-umami-event="home_closing_get_started">
            <span>Get started</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>
      </section>
    </main>

    <footer class="hp-footer hp-container">
      <nav class="hp-footer-links" aria-label="Footer">
        <a href="/support" class="hp-footer-link">Support</a>
        <a href="/accessibility-statement" class="hp-footer-link">Accessibility Statement</a>
        <a href="https://github.com/BRIKEV/twd" target="_blank" rel="noopener" class="hp-footer-link">GitHub<span class="visually-hidden"> (opens in new tab)</span></a>
        <a href="https://www.npmjs.com/package/twd-js" target="_blank" rel="noopener" class="hp-footer-link">npm<span class="visually-hidden"> (opens in new tab)</span></a>
        <a href="https://www.youtube.com/@twd-dev/videos" target="_blank" rel="noopener" class="hp-footer-link">YouTube<span class="visually-hidden"> (opens in new tab)</span></a>
      </nav>
      <p class="hp-footer-meta">Maintained by <a href="https://github.com/kevinccbsg" class="hp-footer-link">Kevin Martínez</a> and <a href="https://github.com/BRIKEV/twd/graphs/contributors" class="hp-footer-link">contributors</a>. MIT License.</p>
    </footer>
  </div>
</template>

<style scoped>
/* ============================================
   Design tokens (homepage-specific)
   ============================================ */
.home-page {
  --hp-max-w: 1100px;
  --hp-gutter: 24px;
  --hp-radius: 10px;
  --hp-measure: 640px;
  --hp-code-bg: rgba(0, 0, 0, 0.03);
  --hp-surface: var(--vp-c-bg-soft);
  --hp-border: var(--vp-c-border);
  --hp-section-gap: 104px;
  /* The one coloured surface on the page: the teams band. Deep brand teal in
     both themes, with white text (11:1). */
  --hp-band-bg: #123956;
  --hp-band-text: #ffffff;
  --hp-band-muted: rgba(255, 255, 255, 0.78);
}

:global(.dark) .home-page {
  --hp-code-bg: rgba(255, 255, 255, 0.04);
  --hp-band-bg: #0f2f47;
}

.hp-container {
  max-width: var(--hp-max-w);
  margin: 0 auto;
  padding-left: var(--hp-gutter);
  padding-right: var(--hp-gutter);
}

/* ============================================
   Entrance animation (hero only, one moment)
   ============================================ */
.hero-oss,
.hero-line,
.hero-sub,
.hero-actions,
.hero-note {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.6s ease, transform 0.6s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.home-page.is-loaded .hero-oss,
.home-page.is-loaded .hero-line,
.home-page.is-loaded .hero-sub,
.home-page.is-loaded .hero-actions,
.home-page.is-loaded .hero-note {
  opacity: 1;
  transform: translateY(0);
}

.hero-oss { transition-delay: 0s; }
.hero-line--1 { transition-delay: 0.04s; }
.hero-line--2 { transition-delay: 0.1s; }
.hero-line--3 { transition-delay: 0.16s; }
.hero-sub { transition-delay: 0.26s; }
.hero-actions { transition-delay: 0.36s; }
.hero-note { transition-delay: 0.44s; }

@media (prefers-reduced-motion: reduce) {
  .hero-oss,
  .hero-line,
  .hero-sub,
  .hero-actions,
  .hero-note {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

/* ============================================
   Navigation
   ============================================ */
.home-nav nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
}

.nav-brand {
  text-decoration: none;
}

.nav-brand-mark {
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: var(--vp-c-brand-1);
  border: 2px solid var(--vp-c-brand-1);
  padding: 4px 10px;
  border-radius: 6px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-links a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--vp-c-text-1);
}

/* Utility */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* ============================================
   Shared section pieces
   ============================================ */
.section-title {
  font-size: 2rem;
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
  max-width: var(--hp-measure);
  margin: 0;
  text-wrap: balance;
}

.section-sub {
  margin: 14px 0 0;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  max-width: var(--hp-measure);
}

.link-list {
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.link-list a {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: opacity 0.2s;
}

.link-list a:hover,
.link-list a:focus-visible {
  opacity: 0.75;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 46px;
  padding: 0 24px;
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  cursor: pointer;
}

.btn-brand {
  background: var(--vp-c-brand-btn);
  color: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 0 0 1px var(--vp-c-brand-btn);
}

.btn-brand:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15), 0 0 0 1px var(--vp-c-brand-btn);
  transform: translateY(-1px);
}

.btn-light {
  background: #fff;
  color: var(--hp-band-bg);
}

.btn-light:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.4);
}

/* ============================================
   Hero
   ============================================ */
.hero {
  padding-top: 64px;
  padding-bottom: var(--hp-section-gap);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: center;
}

.hero-oss {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin: 0 0 18px;
  padding: 5px 12px 5px 10px;
  width: fit-content;
  max-width: 100%;
  border-radius: 999px;
  border: 1px solid var(--hp-border);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.01em;
  text-decoration: none;
}

.hero-oss:hover {
  border-color: var(--vp-c-brand-1);
}

/* brand-1 on brand-soft is short of AA on the dark surface; brand-2 clears it. */
html.dark .hero-oss {
  color: var(--vp-c-brand-2);
}

html.dark .hero-oss:hover {
  border-color: var(--vp-c-brand-2);
}

.hero-headline {
  font-size: 3rem;
  line-height: 1.05;
  font-weight: 800;
  color: var(--vp-c-text-1);
  letter-spacing: -0.03em;
  margin: 0;
}

.hero-line {
  display: block;
}

.hero-sub {
  margin: 24px 0 0;
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  max-width: 500px;
}

.hero-actions {
  display: flex;
  gap: 14px;
  margin-top: 32px;
  flex-wrap: wrap;
  align-items: center;
}

.hero-note {
  margin: 18px 0 0;
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
}

.hero-note-link {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.hero-note-link:hover {
  text-decoration: underline;
}

.hero-code.code-block pre code { font-size: 0.72rem; }

.app-stories {
  padding-bottom: var(--hp-section-gap);
}

/* ============================================
   Quick Start
   ============================================ */
.quick-start {
  padding-bottom: var(--hp-section-gap);
}

.quick-start-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
  gap: 56px;
  align-items: start;
}

.quick-start-frameworks {
  margin: 20px 0 0;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  max-width: 420px;
}

.qs-tabs-wrap {
  min-width: 0;
}

.qs-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 20px;
  padding: 4px;
  border: 1px solid var(--hp-border);
  border-radius: var(--hp-radius);
  background: var(--hp-surface);
  width: fit-content;
  max-width: 100%;
}

.qs-tab {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--vp-c-text-2);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: calc(var(--hp-radius) - 4px);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.qs-tab:hover {
  color: var(--vp-c-text-1);
}

.qs-tab.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

/* brand-1 on brand-soft lands at 4.44:1 on the dark surface; brand-2 clears AA. */
html.dark .qs-tab.is-active {
  color: var(--vp-c-brand-2);
}

.qs-tab:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.steps {
  list-style: none;
  margin: 0;
  padding: 0;
}

.step {
  display: flex;
  gap: 24px;
}

.step-marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  width: 36px;
}

.step-number {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: 700;
  flex-shrink: 0;
}

.step-line {
  flex: 1;
  width: 2px;
  background: var(--hp-border);
  margin: 8px 0;
}

.step-content {
  flex: 1;
  min-width: 0;
  padding-bottom: 40px;
}

.step--last .step-content {
  padding-bottom: 0;
}

.step-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin: 6px 0 12px;
  letter-spacing: -0.01em;
}

.step-desc {
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  margin: 14px 0 0;
}

.step-desc a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Code blocks with window chrome */
.code-block {
  margin-top: 12px;
  border-radius: var(--hp-radius);
  border: 1px solid var(--hp-border);
  overflow: hidden;
  background: var(--hp-surface);
}

.code-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-bottom: 1px solid var(--hp-border);
  background: var(--hp-code-bg);
}

.code-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--vp-c-text-3);
  opacity: 0.25;
}

.code-filename {
  margin-left: 8px;
  font-size: 0.6875rem;
  /* text-2 (not text-3) to clear AA contrast in both themes (WCAG 1.4.3) */
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  letter-spacing: 0.02em;
}

.code-block pre {
  margin: 0;
  padding: 16px;
  overflow-x: auto;
}

.code-block code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.8125rem;
  line-height: 1.7;
  color: var(--vp-c-text-1);
  white-space: pre;
}

/* Minimal syntax hint colors */
.hl-keyword { color: var(--vp-c-brand-1); }
.hl-string { color: var(--pipeline-green); }
.hl-comment { color: var(--vp-c-text-3); font-style: italic; }
.hl-func { color: var(--vp-c-text-1); }
.hl-meta { color: var(--pipeline-gold); }
.hl-prop { color: var(--vp-c-text-2); }
.hl-num { color: var(--pipeline-gold); }

/* ============================================
   AI agent loop
   ============================================ */
.agent-loop {
  padding-bottom: var(--hp-section-gap);
}

.agent-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.9fr);
  gap: 56px;
  align-items: start;
}

.agent-visual {
  min-width: 0;
}

/* ============================================
   Review (record label)
   ============================================ */
.review {
  padding-bottom: var(--hp-section-gap);
}

.review :deep(.pr) {
  margin-top: 40px;
}

.checks {
  list-style: none;
  margin: 36px 0 0;
  padding: 0;
  border: 1px solid var(--hp-border);
  border-radius: var(--hp-radius);
}

.check {
  display: grid;
  grid-template-columns: 18px 210px minmax(0, 1fr);
  gap: 2px 14px;
  padding: 18px 20px;
}

.check + .check {
  border-top: 1px solid var(--hp-border);
}

.check-icon {
  margin-top: 3px;
  color: var(--pipeline-green);
}

.check-name {
  margin: 0;
  font-size: 1rem;
  line-height: 1.5;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.check-result {
  grid-column: 2;
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.check-text {
  grid-column: 3;
  grid-row: 1 / span 2;
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.check-text a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.review-videos-title {
  margin: 56px 0 0;
  font-size: 1.375rem;
  line-height: 1.25;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.bench {
  padding-bottom: var(--hp-section-gap);
}

.bench-bars {
  list-style: none;
  margin: 36px 0 0;
  padding: 0;
  max-width: 1000px;
  display: grid;
  gap: 14px;
}

.bench-row {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr) 110px 190px;
  align-items: center;
  gap: 16px;
  font-size: 0.9375rem;
  color: var(--vp-c-text-2);
}

.bench-tool {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.bench-track {
  height: 14px;
  border-radius: 0 4px 4px 0;
  background: var(--hp-surface);
}

.bench-bar {
  display: block;
  height: 100%;
  border-radius: 0 4px 4px 0;
  background: var(--vp-c-text-3);
}

.bench-row.is-twd .bench-bar {
  background: var(--vp-c-brand-1);
}

.bench-time {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-align: right;
}

.bench-row.is-twd .bench-tool,
.bench-row.is-twd .bench-time {
  color: var(--vp-c-brand-1);
}

.review-points {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  margin-top: 44px;
  max-width: 1000px;
}

.review-points p {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.review-points strong {
  display: block;
  margin-bottom: 4px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.review .link-list {
  margin-top: 32px;
}

/* ============================================
   FAQ
   ============================================ */
.faq {
  padding-bottom: var(--hp-section-gap);
}

.faq-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 48px;
  align-items: start;
}

.faq-list {
  border-top: 1px solid var(--hp-border);
}

.faq-item {
  border-bottom: 1px solid var(--hp-border);
}

.faq-question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  cursor: pointer;
  list-style: none;
}

.faq-question::-webkit-details-marker {
  display: none;
}

.faq-marker {
  position: relative;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--vp-c-brand-1);
}

.faq-marker::before,
.faq-marker::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 12px;
  height: 2px;
  background: currentColor;
  transform: translate(-50%, -50%);
  transition: transform 0.2s ease;
}

.faq-marker::after {
  transform: translate(-50%, -50%) rotate(90deg);
}

details[open] .faq-marker::after {
  transform: translate(-50%, -50%) rotate(0deg);
}

.faq-answer {
  margin: 0;
  padding: 0 36px 20px 0;
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  max-width: 680px;
}

/* ============================================
   Closing
   ============================================ */
.closing {
  text-align: center;
  padding-top: 8px;
}

.closing :deep(.thesis-banner) {
  padding-bottom: 24px;
}


.closing-link {
  display: inline-block;
  margin-top: 12px;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: opacity 0.2s;
}

.closing-link:hover {
  opacity: 0.75;
}

.closing-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 40px;
}

/* ============================================
   Footer
   ============================================ */
.hp-footer {
  margin-top: 4rem;
  padding-top: 2rem;
  padding-bottom: 3rem;
  border-top: 1px solid var(--hp-border);
  text-align: center;
}

.hp-footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin-bottom: 0.75rem;
}

.hp-footer-link {
  color: var(--vp-c-brand-1);
  font-size: 0.9375rem;
  font-weight: 500;
  /* Underline so the link is distinguished by more than colour (WCAG 1.4.1) */
  text-decoration: underline;
  text-underline-offset: 2px;
}

.hp-footer-link:hover,
.hp-footer-link:focus-visible {
  text-decoration-thickness: 2px;
}

.hp-footer-meta {
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  margin: 0;
}

/* ============================================
   Responsive
   ============================================ */
@media (max-width: 900px) {
  .bench-row {
    grid-template-columns: 120px minmax(0, 1fr) 96px;
  }

  .check {
    grid-template-columns: 18px minmax(0, 1fr);
  }

  .check-text {
    grid-column: 2;
    grid-row: auto;
    margin-top: 6px;
  }

  .bench-note {
    grid-column: 2 / -1;
    margin-top: -8px;
    font-size: 0.8125rem;
  }

  .hero-grid,
  .quick-start-grid,
  .agent-grid,
  .faq-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
  }

  .hero-sub {
    max-width: var(--hp-measure);
  }

  .review-points {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .home-page {
    --hp-section-gap: 64px;
  }

  .section-title {
    font-size: 1.625rem;
  }

}

@media (max-width: 640px) {
  .hero {
    padding-top: 40px;
  }

  .hero-headline {
    font-size: 2.25rem;
  }

  .hero-sub {
    font-size: 1rem;
  }

  .nav-links {
    gap: 18px;
  }

  .nav-links a {
    font-size: 0.8125rem;
  }

  .nav-github-text {
    display: none;
  }

  /* The tour is desktop-only; the hero still links it for sharing */
  .nav-links .nav-live-tour {
    display: none;
  }

  .step {
    gap: 16px;
  }

  .step-marker {
    width: 28px;
  }

  .step-number {
    width: 28px;
    height: 28px;
    font-size: 0.75rem;
  }
}
</style>
