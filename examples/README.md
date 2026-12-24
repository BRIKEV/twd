# TWD Examples

**Looking for an example of your framework? See the [full list on twd.dev](https://twd.dev/community#example-repositories).** It covers React, Vue, Angular, Solid, Nuxt, HTMX, vanilla JS and more, each in its own repository that you can clone and run.

A few to start with:

- [twd-backoffice-example](https://github.com/BRIKEV/twd-backoffice-example): a large React app with 209 tests, also written in Playwright, Cypress and Vitest to compare them
- [twd-redux-waypoint](https://github.com/BRIKEV/twd-redux-waypoint): a server-rendered store tested with its real loaders, actions and sessions
- [twd-vue-example](https://github.com/BRIKEV/twd-vue-example): Vue, with pull request recordings

To try TWD with nothing to install, take the [live tour](https://try.twd.dev). To add it to your own app, follow [Getting started](https://twd.dev/getting-started).

## Apps in this folder

These apps run against the TWD code in this repository. They are here to develop and check the library, so they are not the best starting point for your own project.

| App | What it is for |
| --- | --- |
| [twd-test-app](./twd-test-app) | React. The main playground: most features have an example test here |
| [vue-twd-example](./vue-twd-example) | Vue. Checks the bundled build of the sidebar |
| [tutorial-example](./tutorial-example) | React. The app of the [tutorial](https://twd.dev/tutorial/) |

Build TWD once from the root of the repository:

```bash
npm install
npm run build
npm run copy:mock-sw
npm run copy:dist:examples
```

Then start any of them:

```bash
cd examples/twd-test-app
npm install
npm run dev
```

[CONTRIBUTING.md](../CONTRIBUTING.md#testing-in-example-apps) explains which app to use for each kind of change.

## Add your example

Do you use TWD with a framework or setup that is not on the list? Share your repository in [GitHub Discussions](https://github.com/BRIKEV/twd/discussions), or open a pull request that adds it to [`docs/community.md`](../docs/community.md).
