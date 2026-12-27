# TWD (Test While Developing)

[![CI](https://github.com/BRIKEV/twd/actions/workflows/ci.yml/badge.svg)](https://github.com/BRIKEV/twd/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/twd-js.svg)](https://www.npmjs.com/package/twd-js)
[![license](https://img.shields.io/github/license/brikev/twd.svg)](https://github.com/BRIKEV/twd/blob/main/LICENSE)
[![Maintainability](https://qlty.sh/gh/BRIKEV/projects/twd/maintainability.svg)](https://qlty.sh/gh/BRIKEV/projects/twd)
[![Code Coverage](https://qlty.sh/gh/BRIKEV/projects/twd/coverage.svg)](https://qlty.sh/gh/BRIKEV/projects/twd)
[![OSAF: TWD (Test While Developing)](https://img.shields.io/badge/Accessibility%20Framework-TWD%20(Test%20While%20Developing)-F143AB?logo=github&logoColor=000000)](https://github.com/open-source-accessibility/Open-Source-Accessibility-Framework/issues/39)

<p align="center">
  <img src="https://raw.githubusercontent.com/BRIKEV/twd/main/images/twd-sidebar.gif" alt="Two order form tests played from the TWD sidebar: one creates an order, in the other the server rejects it and the form keeps what was typed" width="800"><br>
  <sub>Slowed down to 300 ms per step so you can follow it.</sub>
</p>

> **Frontend tests that run in the browser you develop in.**

TWD adds a sidebar to your dev server. Press play on a test and watch it drive your real app, with its real routes and state. The same tests run headlessly in CI.

**[Take the live tour →](https://try.twd.dev)** Run real TWD tests from the sidebar and watch them drive the page, in your browser, with nothing to install.

## Quick start

```bash
npm install --save-dev twd-js
```

Add the Vite plugin (it loads the sidebar and discovers your test files):

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import { twd } from 'twd-js/vite-plugin'

export default defineConfig({
  plugins: [twd({ open: true })],
})
```

On Vite+, the plugin goes in the same place: see the [Vite+ setup](https://twd.dev/getting-started#_1-add-the-vite-plugin). Angular, Webpack and CDN projects have [their own setup](https://twd.dev/frameworks).

Write a test next to your code:

```ts
// src/App.twd.test.ts
import { twd, screenDom } from 'twd-js'
import { describe, it } from 'twd-js/runner'

describe('App', () => {
  it('shows the heading', async () => {
    await twd.visit('/')
    const heading = await screenDom.findByRole('heading', { level: 1 })
    twd.should(heading, 'be.visible')
  })
})
```

Run `npm run dev` and open the app. The sidebar appears next to it; press play on any test and watch it run against the page you are building.

Works with React, Vue, Angular, Solid, Nuxt, HTMX and vanilla JS, on Vite, Webpack or a CDN. TWD code is guarded by `import.meta.env.DEV`, so nothing reaches your production bundle.

→ **[Full setup guide](https://twd.dev/getting-started)** · **[Framework integration](https://twd.dev/frameworks)**

## What you get

- **Tests next to your app.** Play one test and the app stays on the screen it reached, so you can inspect it in DevTools.
- **Request mocking built in.** `twd-cli` can also validate the mocked responses against your OpenAPI spec.
- **Headless runs for CI**, with coverage and an HTML report.
- **Video for pull requests.** Add a `record` label and a separate job records the tests the branch added or changed.
- **Linting.** `twd-lint` flags a missing `await`, a wrong runner import or a forgotten `it.only`.

## When not to use TWD

- **To check that your services work together.** TWD tests your frontend with mocked requests. Keep a few end-to-end tests with Playwright or Cypress for the rest.
- **If you need Firefox or Safari in CI.** Headless runs use Chrome only.
- **With the Next.js App Router.** The server owns the rendering there, and TWD needs a page that runs in the browser.
- **If you want a clean page for every test.** Tests share one loaded app. That makes them fast, but you have to reset your own state between them.

## With an AI agent

Install the TWD skills in your agent:

```bash
npx skills add BRIKEV/twd-ai   # Cursor, Copilot, Windsurf, Codex and other agents
```

On Claude Code, install it as a plugin:

```bash
claude plugin marketplace add BRIKEV/twd-ai
claude plugin install twd@twd-ai
```

Then ask your agent to set up TWD (`/twd:twd-setup` in Claude Code, `/twd-setup` in other agents). It detects your stack, installs `twd-js` and `twd-cli`, and wires the Vite plugin. Start `npm run dev` and ask for tests: *"Write tests for the checkout page"*.

→ **[Get started with AI agents](https://twd.dev/ai-overview)**

## The TWD ecosystem

Start with `twd-js`. Add the rest when you need it. Everything is MIT licensed.

| Package | What it does |
| --- | --- |
| **[twd-js](https://twd.dev/twd-js)** | The core: the in-browser runner and sidebar, request mocking and assertions. |
| **[twd-cli](https://twd.dev/ci-execution)** | Headless runs for CI and AI agents, with coverage, [OpenAPI contract validation](https://twd.dev/contract-testing) and [per-test video recording](https://twd.dev/recording). |
| **[twd-lint](https://twd.dev/linting)** | Catches TWD test mistakes in the editor and in CI before a browser run. Works with `npx twd-lint` or as an ESLint plugin. |
| **[twd-ai](https://twd.dev/ai-overview)** | Agent skills (and a Claude Code plugin) that set TWD up, then write, run and fix your tests. |

## Examples

- **[twd-shadcn](https://github.com/BRIKEV/twd-shadcn)**: React + shadcn/ui with a [live demo](https://brikev.github.io/twd-shadcn/) you can interact with
- **[twd-react-router](https://github.com/BRIKEV/twd-react-router)**: React Router (Framework Mode) with `createRoutesStub` and loader mocking
- **[twd-tanstack-example](https://github.com/BRIKEV/twd-tanstack-example)**: TanStack Router integration
- **[twd-vue-example](https://github.com/BRIKEV/twd-vue-example)**: Vue 3
- **[twd-angular-example](https://github.com/BRIKEV/twd-angular-example)**: Angular
- **[twd-auth0](https://github.com/BRIKEV/twd-auth0)**: Auth0 session mocking

→ **[All examples and community content](https://twd.dev/community)**

## Documentation

- **[Getting Started](https://twd.dev/getting-started)**: Install, set up, write your first test
- **[Writing Tests](https://twd.dev/writing-tests)**: Selectors, assertions, interactions, navigation
- **[API Mocking](https://twd.dev/api-mocking)**: Built-in request mocking via service worker
- **[Linting](https://twd.dev/linting)**: Catch test mistakes before a browser run with twd-lint
- **[CI Execution](https://twd.dev/ci-execution)**: Headless runs with twd-cli and the run report
- **[Recording Runs](https://twd.dev/recording)**: One video per test, and the `record` label for pull requests
- **[Contract Testing Setup](https://twd.dev/contract-testing-setup)**: Validate mocks against OpenAPI specs in CI
- **[AI agents](https://twd.dev/ai-overview)**: Let your agent set up, write and run tests
- **[API Reference](https://twd.dev/api/)**: Test functions, commands, assertions

## Support

TWD is maintained by [Kevin Martínez](https://github.com/kevinccbsg). See the [support page](https://twd.dev/support) for response times and supported versions.

## Contributing

Open issues or pull requests on [GitHub](https://github.com/BRIKEV/twd). If you're starting out in tech and looking for a beginner-friendly first PR, see the [open issues](https://github.com/BRIKEV/twd/issues). Reach out and the maintainer will help with setup and walk you through it. Read [CONTRIBUTING.md](./CONTRIBUTING.md) first; if you use an AI agent, it must follow the `/contributing` skill described there.

## Contributors ✨

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/kevinccbsg"><img src="https://avatars.githubusercontent.com/u/12685053?v=4&size=100" width="100px" height="100px" alt="Kevin Julián Martínez Escobar"/><br /><sub><b>Kevin Julián Martínez Escobar</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=kevinccbsg" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/DamonCaos"><img src="https://avatars.githubusercontent.com/u/169996368?v=4&size=100" width="100px" height="100px" alt="Javier Rodriguez"/><br /><sub><b>Javier Rodriguez</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=DamonCaos" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/codesthenos"><img src="https://avatars.githubusercontent.com/u/166174180?v=4&size=100" width="100px" height="100px" alt="Guillermo Ruiz Arranz"/><br /><sub><b>Guillermo Ruiz Arranz</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=codesthenos" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://portfolio-pi-ruby-7alj81l6dp.vercel.app/"><img src="https://avatars.githubusercontent.com/u/157389533?v=4&size=100" width="100px" height="100px" alt="Roberto Gomez Fabrega"/><br /><sub><b>Roberto Gomez Fabrega</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=Rober040992" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://raymondportfolio.vercel.app"><img src="https://avatars.githubusercontent.com/u/86033049?v=4&size=100" width="100px" height="100px" alt="Raymond Lin"/><br /><sub><b>Raymond Lin</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=RLinV1" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://bimbisaar.is-a.dev/"><img src="https://avatars.githubusercontent.com/u/210574737?v=4&size=100" width="100px" height="100px" alt="Bimbisaar"/><br /><sub><b>Bimbisaar</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=k9ddo" title="Code">💻</a> <a href="https://github.com/BRIKEV/twd/commits?author=k9ddo" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://abuabdullah5603.vercel.app"><img src="https://avatars.githubusercontent.com/u/102359047?v=4&size=100" width="100px" height="100px" alt="MD Abu Abdullah"/><br /><sub><b>MD Abu Abdullah</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=Abdullah-5603" title="Code">💻</a> <a href="https://github.com/BRIKEV/twd/commits?author=Abdullah-5603" title="Documentation">📖</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/MikeiasYuri"><img src="https://avatars.githubusercontent.com/u/89169609?v=4&size=100" width="100px" height="100px" alt="MikeiasYuri"/><br /><sub><b>MikeiasYuri</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=MikeiasYuri" title="Code">💻</a> <a href="#example-MikeiasYuri" title="Examples">💡</a></td>
      <td align="center" valign="top" width="14.28%"><a href="http://malcolmchen.com"><img src="https://avatars.githubusercontent.com/u/24513097?v=4&size=100" width="100px" height="100px" alt="Malcolm Chen"/><br /><sub><b>Malcolm Chen</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=MalcolmChen97" title="Code">💻</a> <a href="#example-MalcolmChen97" title="Examples">💡</a></td>
      <td align="center" valign="top" width="14.28%"><a href="http://jayjoshi.space"><img src="https://avatars.githubusercontent.com/u/99573111?v=4&size=100" width="100px" height="100px" alt="Jay Joshi"/><br /><sub><b>Jay Joshi</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=gaminbhoot" title="Code">💻</a> <a href="https://github.com/BRIKEV/twd/commits?author=gaminbhoot" title="Documentation">📖</a> <a href="#example-gaminbhoot" title="Examples">💡</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/mintstorms80"><img src="https://avatars.githubusercontent.com/u/309120163?v=4&size=100" width="100px" height="100px" alt="Ivaylo "/><br /><sub><b>Ivaylo </b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=mintstorms80" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Lazorisnotgood"><img src="https://avatars.githubusercontent.com/u/116236972?v=4&size=100" width="100px" height="100px" alt="Lazorisnotgood"/><br /><sub><b>Lazorisnotgood</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=Lazorisnotgood" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/sapeya-dev"><img src="https://avatars.githubusercontent.com/u/371130022?v=4&size=100" width="100px" height="100px" alt="Sophonie Sapeya Kanedja"/><br /><sub><b>Sophonie Sapeya Kanedja</b></sub></a><br /><a href="https://github.com/BRIKEV/twd/commits?author=sapeya-dev" title="Documentation">📖</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind are welcome.

## License

[MIT](https://github.com/BRIKEV/twd/blob/main/LICENSE)
