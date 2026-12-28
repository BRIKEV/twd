---
title: Community & Examples
description: Real-world examples, tutorials, and community content for TWD
---

# Community & Examples

Real-world examples, tutorials, and community content for TWD.

## Live Showcase

A site that ships the TWD sidebar on purpose, so you can run its tests yourself:

- **[TWD live tour](https://try.twd.dev)** — A guided tour where every step is a test you run from the sidebar: your first test, pacing, API mocking with no backend, and a shop with its whole suite under Run All. Its pull requests show [what a recorded PR looks like](https://github.com/BRIKEV/twd-story/pull/1).

## Example Repositories

| Repository | Framework | What it demonstrates |
|------------|-----------|----------------------|
| [twd-vp-vue](https://github.com/BRIKEV/twd-vp-vue) | Vue + Vite+ | TWD in every part of Vite+: the `twd()` plugin in `vp dev`, `twd-lint` in `vp lint` through Oxlint, the commit hook, coverage and CI |
| [twd-story](https://github.com/BRIKEV/twd-story) | Vue + Vite+ | The [live tour](https://try.twd.dev): TWD shipped to production with `initTWD`, pages that react to the sidebar, and a PR recorded by CI |
| [twd-backoffice-example](https://github.com/BRIKEV/twd-backoffice-example) | React + Vite+ | A large back office (orders, customers, invoices, shipments) with 209 tests, and the same suite ported to Playwright, Cypress and Vitest to [compare them](/twd-vs-playwright-cypress-vitest) |
| [twd-redux-waypoint](https://github.com/BRIKEV/twd-redux-waypoint) | React + Redux Waypoint (SSR) | An outdoor store tested with no mocked requests: real loaders, actions, middleware and sessions, with CI, PR recordings and one coverage report for browser and server |
| [twd-shadcn](https://github.com/BRIKEV/twd-shadcn) | React + shadcn/ui | Testing shadcn components (forms, dialogs, tables) with [live demo](https://brikev.github.io/twd-shadcn/) |
| [twd-react-router](https://github.com/BRIKEV/twd-react-router) | React Router (Framework Mode) | SSR-compatible setup with `createRoutesStub`, loader mocking |
| [twd-tanstack-example](https://github.com/BRIKEV/twd-tanstack-example) | React + TanStack Router | TanStack Router integration with route + loader testing |
| [twd-vue-example](https://github.com/BRIKEV/twd-vue-example) | Vue | Vue integration with bundled setup |
| [twd-nuxt-example](https://github.com/BRIKEV/twd-nuxt-example) | Nuxt 4 (SSR) | Pages tested in the browser against a real SQLite backend, with a dev-only reset endpoint |
| [twd-solid-example](https://github.com/BRIKEV/twd-solid-example) | Solid | A todo app with Solid Router and API mocking |
| [twd-gea-example](https://github.com/BRIKEV/twd-gea-example) | [Gea](https://geajs.com/) | A mini TWD tutorial: sidebar, contract testing, coverage, CI and [a recorded PR](https://github.com/BRIKEV/twd-gea-example/pull/1) |
| [twd-hybrids-example](https://github.com/BRIKEV/twd-hybrids-example) | [Hybrids](https://hybrids.js.org/) | The same mini tutorial on web components, with [a recorded PR](https://github.com/BRIKEV/twd-hybrids-example/pull/1) |
| [twd-vanjs-example](https://github.com/BRIKEV/twd-vanjs-example) | [VanJS](https://vanjs.org/) | The same mini tutorial with no framework plugin and a small History API router, with [a recorded PR](https://github.com/BRIKEV/twd-vanjs-example/pull/1) |
| [twd-angular-example](https://github.com/BRIKEV/twd-angular-example) | Angular | Angular integration with manual test imports |
| [twd-auth0](https://github.com/BRIKEV/twd-auth0) | React + Auth0 | Auth session mocking with Sinon stubs |
| [twd-auth0-pkce](https://github.com/BRIKEV/twd-auth0-pkce) | React + Auth0 PKCE | PKCE flow mocking for SPAs |
| [twd-tutorial](https://github.com/BRIKEV/twd-tutorial) | React | Step-by-step companion to the [tutorial](/tutorial/) |
| [twd-create-react-app](https://github.com/BRIKEV/twd-create-react-app) | Create React App (Webpack) | `require.context` test loading, react-router loaders/actions, CI with twd-cli and contract validation |
| [twd-vanillajs](https://github.com/BRIKEV/twd-vanillajs) | Vanilla JS (no bundler) | TWD loaded from a CDN via an import map, counter + todo list, API mocking, CI with twd-cli and contract validation |
| [twd-htmx](https://github.com/BRIKEV/twd-htmx) | HTMX (no bundler) | TWD loaded from a CDN, HTMX todo list tested against a real HTML backend with a dev-only reset endpoint |
| [twd-cells](https://github.com/BRIKEV/twd-cells) | Open Cells (Lit) | BBVA's Web Components framework: hashbang-router pages, request mocking, real localStorage, and CI with coverage via the vite plugin |
| [frontend-challenge](https://github.com/kevinccbsg/frontend-challenge) | React + Vite | Testing Library `render()` component tests running in the browser next to jsdom tests of the same component |

### In-Repo Examples

The main TWD repository also includes working examples:

- **[twd-test-app](https://github.com/BRIKEV/twd/tree/main/examples/twd-test-app)** — React app with forms, API mocking, and component mocking
- **[vue-twd-example](https://github.com/BRIKEV/twd/tree/main/examples/vue-twd-example)** — Vue integration
- **[tutorial-example](https://github.com/BRIKEV/twd/tree/main/examples/tutorial-example)** — Small React app, used to test every change to TWD

## Videos

Demos, tutorials and short concept videos are on the **[TWD YouTube channel](https://www.youtube.com/@twd-dev/videos)**.

Talks:

- [TWD: Una nueva forma de testear el frontend](https://www.youtube.com/watch?v=F0b63Cl6_Mo) (Commit Conf, Spanish)
- [Testing while developing: una nueva forma de testear en frontend](https://www.youtube.com/watch?v=qsHowBWgJn8) (Spanish)

## Podcasts

- **Una nueva forma de testear frontend con TWD | Kevin Martinez #83** (Spanish)
  - [YouTube](https://www.youtube.com/watch?v=qkFe4kayGIw) | [Spotify](https://spotifycreators-web.app.link/e/a6xQdwYSF0b)

- **How to Test This - Episode #14: How to Test with Testing While Developing (TWD) - Kevin Martínez**
  - [YouTube](https://youtu.be/O4QahYTYQgE) | [Spotify](https://open.spotify.com/episode/6mQV2liEL68mM9JqRXpPVo)

## Blog Posts

Written by [Kevin Martinez](https://www.linkedin.com/in/kevinjmartinez/), TWD maintainer. More posts on [DEV.to](https://dev.to/kevinccbsg). Follow on [Bluesky](https://bsky.app/profile/kevintwd.bsky.social).

## Contributors

Thanks to [everyone who has contributed to TWD](https://github.com/BRIKEV/twd#contributors-). If you're looking for a beginner-friendly first PR, see the [good first issues](https://github.com/BRIKEV/twd/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22). Reach out and I'll help with setup and walk you through it.
