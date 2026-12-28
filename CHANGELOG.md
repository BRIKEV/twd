## <small>1.19.0 (2026-12-28)</small>

* feat(plugin): serve the mock service worker from the Vite plugin (#572) ([76ce036](https://github.com/BRIKEV/twd/commit/76ce0365cba5034c7a66fc1be54e55915059c4b4)), closes [#572](https://github.com/BRIKEV/twd/issues/572)
* docs: rewrite the tutorial as 12 lessons with a new repo (#566) ([585ca46](https://github.com/BRIKEV/twd/commit/585ca46368dc7ccaf4ba5e396cc92d400ae55cee)), closes [#566](https://github.com/BRIKEV/twd/issues/566)
* docs: add sapeya-dev as a contributor for doc (#565) ([a952ab7](https://github.com/BRIKEV/twd/commit/a952ab73a1405266c5c0313ccaa98a21fdd73eb1)), closes [#565](https://github.com/BRIKEV/twd/issues/565)
* docs: document how mock url matching works (#562) ([5bf7f02](https://github.com/BRIKEV/twd/commit/5bf7f02e0d9b3d0a60ef609ec8247dd938bc02c0)), closes [#562](https://github.com/BRIKEV/twd/issues/562)
* docs: add Lazorisnotgood as a contributor for doc (#564) ([f715cac](https://github.com/BRIKEV/twd/commit/f715cacade8c43b748c14657ef050289551917e6)), closes [#564](https://github.com/BRIKEV/twd/issues/564)
* docs: correct waitForRequest request body example (#561) ([4836b03](https://github.com/BRIKEV/twd/commit/4836b03fd022f7c0fb887d8bf0f5a3c26ba120f2)), closes [#561](https://github.com/BRIKEV/twd/issues/561)
* chore: add the Node types (#571) ([772367d](https://github.com/BRIKEV/twd/commit/772367d150b7b4f6830fa031fa016feb77c4f88c)), closes [#571](https://github.com/BRIKEV/twd/issues/571)
* chore(deps-dev): bump lint-staged from 17.7.0 to 17.7.1 (#569) ([346298b](https://github.com/BRIKEV/twd/commit/346298bf620e8b237b4fcdb21f3b0937610dca19)), closes [#569](https://github.com/BRIKEV/twd/issues/569)
* chore(deps-dev): bump prettier from 3.10.2 to 3.10.3 (#568) ([19fbd6a](https://github.com/BRIKEV/twd/commit/19fbd6ab714766e399f04ee2d2efc75732f6c626)), closes [#568](https://github.com/BRIKEV/twd/issues/568)
* chore(deps-dev): bump @microsoft/api-extractor from 7.61.0 to 7.61.1 (#567) ([81f6e1c](https://github.com/BRIKEV/twd/commit/81f6e1c9e0a2646ea173141cc0167ab196e2ec6d)), closes [#567](https://github.com/BRIKEV/twd/issues/567)
* chore: add the logo and file icons as SVG (#563) ([0bd2387](https://github.com/BRIKEV/twd/commit/0bd2387e2f88659f74dc2558f0b064f05504f8c9)), closes [#563](https://github.com/BRIKEV/twd/issues/563)

**With the `twd()` plugin there is no service worker to install.** The plugin serves the `mock-sw.js` of the installed `twd-js` in development, so it is always the right version. There is no `npx twd-js init public` step, in a new project or after an upgrade, and the terminal says what is running:

```
➜  TWD:     mocking worker at /mock-sw.js (dev only, v1.19.0)
➜  TWD:     public/mock-sw.js is not used, you can delete it
```

The second line shows only when there is an old copy in `public/`. Nothing breaks if you keep it, but it is no longer used, so changes made to it by hand have no effect. A step in your CI that runs `twd-js init` can go too. It works with Vite's `base` and with `serviceWorkerUrl`, and `serviceWorker: false` turns it off.

**Without the plugin nothing changes.** Angular, webpack, htmx, plain HTML and any setup that calls `initTWD` by hand still need `npx twd-js init public`, also after upgrading to this version.

**Also:**

- `removeMockServiceWorker()` no longer warns when there was no worker to remove. It still warns when `public/` has one and the build output does not.
- `twd-js init` has no `--save` flag. It only printed a reminder. Commands that still pass it keep working.

No runtime dependency changes.

## <small>1.18.0 (2026-12-27)</small>

* feat(diagnostics): report mock rules registered before SW controls page (#548) ([4071ce1](https://github.com/BRIKEV/twd/commit/4071ce10ce70646c30b431befbe0100fc0ff3a02)), closes [#548](https://github.com/BRIKEV/twd/issues/548)
* docs: add Redux Waypoint, drop Astro and polish the setup pages (#556) ([ef29df6](https://github.com/BRIKEV/twd/commit/ef29df6248d15a343239e10d2dfd969604788e1a)), closes [#556](https://github.com/BRIKEV/twd/issues/556)
* docs: remove the outdated TWD_PROMPT.md (#554) ([9d1269c](https://github.com/BRIKEV/twd/commit/9d1269c6c4468c922ef333f025d31efc04966247)), closes [#554](https://github.com/BRIKEV/twd/issues/554)
* docs: put the Vite plugin first in the README, home and llms.txt (#553) ([28702f2](https://github.com/BRIKEV/twd/commit/28702f2005752e67c281b9e2a15dea1717dc8c0c)), closes [#553](https://github.com/BRIKEV/twd/issues/553)
* docs: lead the setup with the Vite plugin (#551) ([d7cde0f](https://github.com/BRIKEV/twd/commit/d7cde0fadac505e27eb24dad0159455fc646d8b1)), closes [#551](https://github.com/BRIKEV/twd/issues/551)
* docs: use Testing Library queries in every example (#552) ([bea05d3](https://github.com/BRIKEV/twd/commit/bea05d3436029bd5401d071f0e0ff9f7e61c3f93)), closes [#552](https://github.com/BRIKEV/twd/issues/552)
* docs: retire twd-relay from the docs (#550) ([de548cc](https://github.com/BRIKEV/twd/commit/de548ccd36eb7859b5a5787859b91b47742fd76e)), closes [#550](https://github.com/BRIKEV/twd/issues/550)
* docs: let twd-cli start the dev server (#549) ([09a3710](https://github.com/BRIKEV/twd/commit/09a3710107319bc3573c73458018de578fb7799a)), closes [#549](https://github.com/BRIKEV/twd/issues/549)
* chore(deps-dev): bump jsdom from 31.0.1 to 31.3.0 (#503) ([cdfaf73](https://github.com/BRIKEV/twd/commit/cdfaf730a47f435fc98f51f9cfa9a8943233bba4)), closes [#503](https://github.com/BRIKEV/twd/issues/503)

**A mock registered too early is now visible.** In a fresh browser, which is every CI run, the first test can call `twd.mockRequest` before the service worker controls the page. The rule never reaches the worker, and the failure only said `getMe never requested`, which points at the app. Now:

- the failure diagnostics say whether a service worker controlled the page, and which rules were registered before it did;
- the console warns once when it happens.

To see it in the terminal with `twd-cli`, use `twd-cli` 1.17.0 or newer. Thanks to @gaminbhoot.

**Nothing else changes.** This only reports the problem: `mockRequest` does not wait or retry, and its timing is the same. No runtime dependency changes, and the service worker script is the same apart from its version number.

## <small>1.17.1 (2026-12-25)</small>

* fix(visit): reset the screen when only the query string or hash changes (#546) ([36d7aa5](https://github.com/BRIKEV/twd/commit/36d7aa5c3f07a8534fe4fe461697ad5e058f955f)), closes [#546](https://github.com/BRIKEV/twd/issues/546)
* fix(runner): infer it.each parameters for tables with mixed row types (#543) ([8701a85](https://github.com/BRIKEV/twd/commit/8701a85c777c9bdde18fdf7daa8d5a802d1d4819)), closes [#543](https://github.com/BRIKEV/twd/issues/543)
* docs: add mintstorms80 as a contributor for code (#544) ([10d1f71](https://github.com/BRIKEV/twd/commit/10d1f71276552d98ec65a1d0e8be348c6bca4129)), closes [#544](https://github.com/BRIKEV/twd/issues/544)
* docs: update the benchmark page to the showcase's current numbers (#542) ([0c520d5](https://github.com/BRIKEV/twd/commit/0c520d5de6ede28cfa19a456b97fabe90b2d5f41)), closes [#542](https://github.com/BRIKEV/twd/issues/542)
* docs: reorder the landing sections and update the benchmark numbers (#541) ([2497f41](https://github.com/BRIKEV/twd/commit/2497f41c2bb18aa5204e6911e361d8d4469f1e62)), closes [#541](https://github.com/BRIKEV/twd/issues/541)
* docs: ask for a consumer types case in the contributing skill (#539) ([b8d3f92](https://github.com/BRIKEV/twd/commit/b8d3f92b44f42593af0b8212c85873b167a2ba7b)), closes [#539](https://github.com/BRIKEV/twd/issues/539)
* docs: add Redux Waypoint to the examples and point examples/README to the full list (#537) ([c867775](https://github.com/BRIKEV/twd/commit/c867775bf0c299808fe32add17762bc0efc2d832)), closes [#537](https://github.com/BRIKEV/twd/issues/537)
* docs: cover docs and chores in the contributing skill (#536) ([a5d0c2c](https://github.com/BRIKEV/twd/commit/a5d0c2cca99ad2d35d132f6e23c0b4c69ded1ad9)), closes [#536](https://github.com/BRIKEV/twd/issues/536)
* docs: document the Vite+ setup next to the Vite one (#534) ([d095fbd](https://github.com/BRIKEV/twd/commit/d095fbd247636a149233e4109e44aaaee1fc87ea)), closes [#534](https://github.com/BRIKEV/twd/issues/534)
* docs: rework the landing and README around how TWD works (#535) ([a880da8](https://github.com/BRIKEV/twd/commit/a880da8ffe6a0d73064659a3aa359272bc0eb8a6)), closes [#535](https://github.com/BRIKEV/twd/issues/535)
* ci: type-check the example tests against the built package (#540) ([ada06b9](https://github.com/BRIKEV/twd/commit/ada06b93fe2a91457f1194e23a09424f19574eb9)), closes [#540](https://github.com/BRIKEV/twd/issues/540)

**`twd.visit` starts from a clean screen when only the query string or the hash changes.** Going from `/list` to `/list?page=2` used to keep the same screen mounted, so what a previous test typed or opened was still there. Now it resets, the same as visiting the exact same URL. With hash routers, the route inside the hash is what counts.

This can change a test that relied on the screen staying mounted between two visits to the same path. To test that kind of navigation, click the link or button that changes the query string instead of calling `twd.visit` again.

**`it.each` infers its parameters for tables with mixed row types.** With an `as const` table whose rows have different types, the parameters of the test function became an implicit `any` and strict mode reported an error, although the test ran fine. They are typed now. Only the types change. Thanks to @mintstorms80.

**Nothing else changes.** No API is added and no dependency changes. The service worker script is the same apart from its version number.

## <small>1.17.0 (2026-12-23)</small>

* feat(asserts): add be.required assertion (#528) ([5153496](https://github.com/BRIKEV/twd/commit/5153496705977f27281fbca89defd856aacb284e)), closes [#528](https://github.com/BRIKEV/twd/issues/528)
* feat(examples): add Modal portal example page and screenDomGlobal tests (#519) ([a1e7d0a](https://github.com/BRIKEV/twd/commit/a1e7d0a6da1629c0a553a1fb0a8c8415c33e3fff)), closes [#519](https://github.com/BRIKEV/twd/issues/519)
* feat(examples): add Toast example page and twd.waitFor tests (#518) ([8526b6c](https://github.com/BRIKEV/twd/commit/8526b6c336c7c24d259257a038b45cc448555ec7)), closes [#518](https://github.com/BRIKEV/twd/issues/518)
* feat(url): add have.pathname assertion (#517) ([2559bd7](https://github.com/BRIKEV/twd/commit/2559bd758e068f54e5e776f9ef6466932aea0780)), closes [#517](https://github.com/BRIKEV/twd/issues/517)
* feat(runner): add it.each for parameterized tests (#506) ([b3f9a33](https://github.com/BRIKEV/twd/commit/b3f9a3312bc87c8a108931a2bf643f46821ad645)), closes [#506](https://github.com/BRIKEV/twd/issues/506)
* docs: add contributing skill, AGENTS.md and CODEOWNERS (#508) ([6c4e3df](https://github.com/BRIKEV/twd/commit/6c4e3df5ef0de45e7350ff74b0111e7130efbb19)), closes [#508](https://github.com/BRIKEV/twd/issues/508)
* docs: memory report page for twd-cli --memory (#499) ([49a6fb4](https://github.com/BRIKEV/twd/commit/49a6fb4bbdbc2bbd163dfeb599b58b77ef1f2f9a)), closes [#499](https://github.com/BRIKEV/twd/issues/499)
* docs: add Vitest Browser Mode to the benchmark, refresh the numbers (#491) ([082cb3d](https://github.com/BRIKEV/twd/commit/082cb3d0b0fd475f329ece1d02b3826831fe5a91)), closes [#491](https://github.com/BRIKEV/twd/issues/491)
* test(examples): add Tabs page with ArrowRight keyboard navigation (#530) ([9153ba1](https://github.com/BRIKEV/twd/commit/9153ba11f829a9920ddc291f2dae409dfeade5ff)), closes [#530](https://github.com/BRIKEV/twd/issues/530)
* test(examples): wait for the contacts page to render (#531) ([42aabfd](https://github.com/BRIKEV/twd/commit/42aabfd44c9469e097b92c57af508fdf6383e7c2)), closes [#531](https://github.com/BRIKEV/twd/issues/531)
* ci: limit the token permissions of the example app workflows (#527) ([379663b](https://github.com/BRIKEV/twd/commit/379663b78201d6f6c3ed429f04cba53799f44a59)), closes [#527](https://github.com/BRIKEV/twd/issues/527)
* chore(deps-dev): bump @microsoft/api-extractor from 7.60.1 to 7.61.0 (#512) ([ccaf078](https://github.com/BRIKEV/twd/commit/ccaf0781b03cdb97ad2e185d7ed01c36b6725429)), closes [#512](https://github.com/BRIKEV/twd/issues/512)
* chore: fix the last two CodeQL alerts (#529) ([c15454e](https://github.com/BRIKEV/twd/commit/c15454e4675bda8d304c696c9334d4b7dd9d41b9)), closes [#529](https://github.com/BRIKEV/twd/issues/529)
* chore(examples): sync mock-sw.js with 1.16.1 and add it to the release steps (#526) ([8ad6d36](https://github.com/BRIKEV/twd/commit/8ad6d36195d83b2d1038c4da4b2d54ec5b68c918)), closes [#526](https://github.com/BRIKEV/twd/issues/526)
* chore(deps-dev): bump vite from 8.4.1 to 8.4.4 (#513) ([9a17ad6](https://github.com/BRIKEV/twd/commit/9a17ad6c4295c0061302271db554420851b48e8d)), closes [#513](https://github.com/BRIKEV/twd/issues/513)
* chore(deps-dev): bump eslint from 10.16.0 to 10.17.0 (#511) ([42b78b7](https://github.com/BRIKEV/twd/commit/42b78b71d6ffb842a18dafe7f6435bc2dce8980a)), closes [#511](https://github.com/BRIKEV/twd/issues/511)
* chore(deps-dev): bump es-module-lexer from 3.0.5 to 3.0.6 (#510) ([23b57d1](https://github.com/BRIKEV/twd/commit/23b57d18fa7cf4da723e04e142660c838b9435e7)), closes [#510](https://github.com/BRIKEV/twd/issues/510)
* chore(deps): add 7-day Dependabot cooldown (#509) ([2d252e4](https://github.com/BRIKEV/twd/commit/2d252e4b4ca747b2315ad0875238aab7ddbc9e9c)), closes [#509](https://github.com/BRIKEV/twd/issues/509)
* chore(deps): bump preact from 11.1.0 to 11.3.0 (#504) ([22d3c15](https://github.com/BRIKEV/twd/commit/22d3c154b244f31b80df9caceb005dd557734cf9)), closes [#504](https://github.com/BRIKEV/twd/issues/504)
* chore(deps-dev): bump typescript-eslint from 8.75.0 to 8.76.0 (#502) ([9e0dd6d](https://github.com/BRIKEV/twd/commit/9e0dd6db0236d951db351e8e2a5c1732171f21ce)), closes [#502](https://github.com/BRIKEV/twd/issues/502)
* chore(deps-dev): bump globals from 17.14.0 to 17.15.0 (#501) ([d8b5145](https://github.com/BRIKEV/twd/commit/d8b5145daab074f58d2c3a4ec99f97eae778233f)), closes [#501](https://github.com/BRIKEV/twd/issues/501)
* chore(deps-dev): bump @types/react from 19.3.3 to 19.3.4 (#500) ([759305e](https://github.com/BRIKEV/twd/commit/759305e19e127212d62bbeb4ec17ae8b42a31666)), closes [#500](https://github.com/BRIKEV/twd/issues/500)
* chore(deps-dev): bump vite in /examples/vue-twd-example (#498) ([61c2bbf](https://github.com/BRIKEV/twd/commit/61c2bbfc86e02583f188b872c4f5bd016459aa4b)), closes [#498](https://github.com/BRIKEV/twd/issues/498)
* chore(deps-dev): bump typescript-eslint from 8.73.0 to 8.75.0 (#496) ([dc4c970](https://github.com/BRIKEV/twd/commit/dc4c9708fa676dcb7d94f0c34478c086f4037b3b)), closes [#496](https://github.com/BRIKEV/twd/issues/496)
* chore(deps-dev): bump eslint-config-prettier from 10.1.8 to 10.2.0 (#495) ([bfbfcc0](https://github.com/BRIKEV/twd/commit/bfbfcc0dadfb86660d971cde4472a87633d9b22e)), closes [#495](https://github.com/BRIKEV/twd/issues/495)
* chore(deps): bump @testing-library/user-event from 14.6.13 to 14.6.15 (#494) ([42c5f6e](https://github.com/BRIKEV/twd/commit/42c5f6ec72cb5e43f9842d289c3cb1db67aafe51)), closes [#494](https://github.com/BRIKEV/twd/issues/494)
* chore(deps-dev): bump eslint from 10.15.0 to 10.16.0 (#493) ([458c68c](https://github.com/BRIKEV/twd/commit/458c68c33e60504455bdc4c6e293f74c0378a6d4)), closes [#493](https://github.com/BRIKEV/twd/issues/493)
* chore(deps-dev): bump lint-staged from 17.6.2 to 17.7.0 (#492) ([9d82926](https://github.com/BRIKEV/twd/commit/9d829261d4fe9f808cf290a9e1770b255d229d52)), closes [#492](https://github.com/BRIKEV/twd/issues/492)
* chore(docs): declare Content-Signals in robots.txt (#497) ([d76a9d8](https://github.com/BRIKEV/twd/commit/d76a9d847675b4ea584c288fd983284cb2154c71)), closes [#497](https://github.com/BRIKEV/twd/issues/497)

**Parameterized tests with `it.each`.** One test per row of a table, with the array form of Vitest. An array row is spread into the test function, and an object or a single value is passed as one argument. The name accepts `%s`, `%d`, `%#` and `$key`, and each row shows up as its own test in the sidebar. Thanks to @k9ddo.

```ts
it.each([
  { role: 'admin', canDelete: true },
  { role: 'viewer', canDelete: false },
])('$role can delete: $canDelete', async ({ role, canDelete }) => {
  // one regular test per row
});
```

**Check the path without the rest of the URL.** `twd.url().should('have.pathname', '/contacts')` compares the exact pathname and ignores the origin, the query string and the hash. `contain.url` also passes on `/contacts/1`, and `eq` needs the whole URL. Thanks to @Abdullah-5603.

**Required fields.** `be.required` passes when a field has the native `required` or `aria-required="true"`, so it works on custom fields too. Like the other assertions, it can be negated with `not.be.required`. Thanks to @gaminbhoot.

**Nothing else changes.** No existing API, option or default is different, and no dependency is added. The service worker script is the same apart from its version number.

## <small>1.16.1 (2026-12-13)</small>

* fix: expose within and attribute queries on window.TWD (#489) ([2bfafbb](https://github.com/BRIKEV/twd/commit/2bfafbb7ac8a7029bf1aed35cf15536ca1e4c3bf)), closes [#489](https://github.com/BRIKEV/twd/issues/489)

**The new queries on `window.TWD`.** 1.16.0 added `within`, `queryByAttribute`, `queryAllByAttribute` and `logRoles` to the `twd-js` package, but not to the global build in `dist/twd.global.js`, so a page loading TWD with a classic `<script>` tag could not use them. They are on `window.TWD` now, together with `configureScreenDom`, which was missing there from before.

**Nothing else changes.** The ESM entries and the service worker script are the same apart from the version number. The global build grows by about 320 bytes gzipped.

## <small>1.16.0 (2026-12-13)</small>

* feat: export within and attribute queries from twd-js (#487) ([cdd3e5b](https://github.com/BRIKEV/twd/commit/cdd3e5bae1edcf4d0d3c2890e5fe43f5f6c0ea00)), closes [#487](https://github.com/BRIKEV/twd/issues/487)
* docs: remove Astro from site description, keywords and README (#486) ([91b643e](https://github.com/BRIKEV/twd/commit/91b643e0312b356d1a4164ecc14c760358acac99)), closes [#486](https://github.com/BRIKEV/twd/issues/486)
* docs: list the tool comparison page in llms.txt (#484) ([607a9f2](https://github.com/BRIKEV/twd/commit/607a9f2aa472d97080accc8ea05731521450997b)), closes [#484](https://github.com/BRIKEV/twd/issues/484)
* docs: TWD vs Playwright, Cypress and Vitest comparison page (#483) ([a8f1115](https://github.com/BRIKEV/twd/commit/a8f111533f14b106bb5b309d09917773e6694bb0)), closes [#483](https://github.com/BRIKEV/twd/issues/483)
* docs: clearer search title and description for the testing trophy page (#482) ([5a7e148](https://github.com/BRIKEV/twd/commit/5a7e1480842b9cea2d46c7cc424dc5c0824af5db)), closes [#482](https://github.com/BRIKEV/twd/issues/482)
* docs: clearer search title and description for the frameworks page (#481) ([b302d48](https://github.com/BRIKEV/twd/commit/b302d4830c2980500cf742f11e9be5219edeca6d)), closes [#481](https://github.com/BRIKEV/twd/issues/481)
* Show an open source MIT badge in the landing hero (#480) ([8f179eb](https://github.com/BRIKEV/twd/commit/8f179ebb7dc7c9841aafb57a9757fe87c3b40e88)), closes [#480](https://github.com/BRIKEV/twd/issues/480)
* chore(deps-dev): bump prettier from 3.10.1 to 3.10.2 (#478) ([dfaf980](https://github.com/BRIKEV/twd/commit/dfaf980d8c82bc903aea179124d78797ca03779c)), closes [#478](https://github.com/BRIKEV/twd/issues/478)
* chore(deps-dev): bump @vitejs/plugin-react from 6.3.0 to 6.3.1 (#477) ([01a89fd](https://github.com/BRIKEV/twd/commit/01a89fd064bf203a38527269b7152ac5f78ddbc5)), closes [#477](https://github.com/BRIKEV/twd/issues/477)
* chore(deps-dev): bump @types/react from 19.3.0 to 19.3.3 (#476) ([78377a7](https://github.com/BRIKEV/twd/commit/78377a744189bc73515dfcaccb85238dc61a646a)), closes [#476](https://github.com/BRIKEV/twd/issues/476)
* chore(deps-dev): bump vite from 8.3.8 to 8.4.1 (#474) ([ee8f5e0](https://github.com/BRIKEV/twd/commit/ee8f5e054d7d457d510cf372bce8761664d9a6e3)), closes [#474](https://github.com/BRIKEV/twd/issues/474)

**Scoped queries without importing Testing Library.** `twd-js` now exports `within`, so a test can find a dialog or a drawer and query inside it without importing `@testing-library/dom` itself. That import only worked when the package manager happened to hoist the package, and since `twd-js` bundles its own copy it always ran on a different one, so settings applied with `configureScreenDom`, such as a custom `testIdAttribute`, never reached it. The exported `within` uses TWD's copy, and every query made through it shows up in the sidebar log like the `screenDom` ones.

```ts
import { screenDomGlobal, userEvent, within } from 'twd-js';

const drawer = await screenDomGlobal.findByRole('dialog', { name: 'New task' });
await userEvent.click(await within(drawer).findByRole('button', { name: 'Save' }));
```

**Selectors for apps with poor accessibility.** `queryByAttribute` and `queryAllByAttribute` find elements by any attribute the app already has, such as `formcontrolname` in Angular, `name` or a custom `data-qa`, inside a container. `logRoles(element)` prints the roles and accessible names an element exposes, to see what `findByRole` can reach before choosing a selector. The [Testing Library page](https://twd.dev/testing-library#apps-without-good-accessibility) now lists the order of selectors to try when roles and labels are missing.

**Nothing else changes.** No existing API, option or default is different, and no dependency is added: all four come from `@testing-library/dom`, which `twd-js` already ships.

## <small>1.15.1 (2026-12-06)</small>

* docs: CI troubleshooting page with the warm-up, and a shorter CI execution page (#469) ([3084068](https://github.com/BRIKEV/twd/commit/3084068f775cbd377bb2a92058001d2a57c14c5d)), closes [#469](https://github.com/BRIKEV/twd/issues/469)
* fix(visit): unmount the screen when visiting the URL the page is already on (#472) ([3053003](https://github.com/BRIKEV/twd/commit/30530037264a378076a111963a7b8f41c509bd13)), closes [#472](https://github.com/BRIKEV/twd/issues/472)
* fix(mocking): listen for hits before the service worker finishes registering (#470) ([3cf7a58](https://github.com/BRIKEV/twd/commit/3cf7a58754aff3f0c87ee3abee996e8fc1415ecc)), closes [#470](https://github.com/BRIKEV/twd/issues/470)

**A hit that happened before TWD was listening.** `waitForRequest` could time out on a request that had already been mocked and answered, when a test ran right after a page load. TWD attached its listener for the service worker's messages only after `serviceWorker.register()` resolved, and that call checks the worker script for updates, which takes a while on a busy dev server. A worker that already controls the page answers mocked requests straight away, so its "rule executed" message could arrive before anyone was listening. The app got its mocked data and the test still failed with `Rule "..." was not executed within 3000ms`.

The listener is now attached before anything is awaited. It affected the first test after any page load: the first test of a run, the first one after twd-cli's warm-up reload, and every round of `--repeat`. With retries on it showed up as a test that passed on its second attempt.

**A visit to the current URL that reset nothing.** `twd.visit` to the URL the page is already on goes through a route that does not exist first, so the router unmounts the screen and the next test starts clean. It waited a fixed 10 ms there. On a busy machine a router can take longer than that to leave the screen, the two navigations cancelled out, and the screen stayed mounted with the previous test's state and never asked for its data again. The test then waited the whole timeout for a request that was never made.

The visit now waits until the app has changed something in the DOM, up to 500 ms, then two frames. That adds about 33 ms to a visit to the current URL and nothing to any other visit. An app that never reacts, typically one with no router, stops being waited for after two visits, so it pays about one second per page load in total.

**URLs with a query string or a hash count as the same URL now.** Only the path was compared, so `visit('/customers/1?tab=refunds')` while on that URL never got the detour. The whole URL is compared now.

**Hash routers: a change in behaviour.** For the same reason, an app with hash routes (`/#/orders`) never had its screen unmounted on a visit to the current URL. Now it does, like any other app, and the throwaway route goes in the hash so the router sees it. A test that relied on state surviving such a visit will see a fresh screen instead.

**Nothing else changes.** No API, option or default is different, and the service worker script is the same apart from its version number.

## <small>1.15.0 (2026-12-06)</small>

* feat(vite-plugin): serve the app's lazy entries for a warm-up (#467) ([40d506a](https://github.com/BRIKEV/twd/commit/40d506af419e4d0ea8b580d50ff4f6e55ec8daec)), closes [#467](https://github.com/BRIKEV/twd/issues/467)
* docs: hunting flaky tests, navigationTimeout and run timings for twd-cli (#466) ([adbc992](https://github.com/BRIKEV/twd/commit/adbc992673a15ab7474548e25d4c70afda40e4d2)), closes [#466](https://github.com/BRIKEV/twd/issues/466)

**Lazy entries for a warm-up.** The `twd()` plugin now finds the app's lazy screens and serves them at `<base>__twd/lazy-entries`, as `{ "entries": ["/src/pages/orders.tsx", ...] }`. It scans each module the dev server transforms for dynamic `import()` calls and resolves them the way Vite does, aliases included, so nobody has to list them and a route added later is picked up by itself. The test files, dependencies and imports with a query are left out.

This is what lets a runner load every lazy screen before a run. A dev server compiles a module the first time it is requested, so on a small CI runner the first test to visit a lazy screen can take longer than the 3 seconds it waits for its first request. `twd-cli` uses the endpoint for its `"warmup": true` option.

**Nothing changes unless something asks.** The endpoint only answers when it is requested, the plugin still applies to the dev server alone, and the package's runtime dependencies are the same: `es-module-lexer` is bundled into `twd-js/vite-plugin`.

## <small>1.14.1 (2026-12-02)</small>

* docs: add canonical URLs and keep redirect stubs out of the sitemap (#458) ([78a122d](https://github.com/BRIKEV/twd/commit/78a122dd8d774312fb7c0e595a43fba278caf2ec)), closes [#458](https://github.com/BRIKEV/twd/issues/458)
* docs: align the README and landing install instructions (#464) ([e6fb56f](https://github.com/BRIKEV/twd/commit/e6fb56f670d40fb7fe7f34280c3b9e3557891ce1)), closes [#464](https://github.com/BRIKEV/twd/issues/464)
* docs: describe twd-ai as agent-neutral skills on the landing (#463) ([dc42e44](https://github.com/BRIKEV/twd/commit/dc42e44457497743e3bf26d837588093f019a0ec)), closes [#463](https://github.com/BRIKEV/twd/issues/463)
* docs(twd-ai): rename the setup skills and move the patterns file for 2.0 (#462) ([7236994](https://github.com/BRIKEV/twd/commit/72369949d20ce9b263301dc5d3bade45d23c8345)), closes [#462](https://github.com/BRIKEV/twd/issues/462)
* chore: add Vite plugin registry metadata to package.json (#460) ([b48e28b](https://github.com/BRIKEV/twd/commit/b48e28b8a9f389aa5e168cbac39dfee6c5fe1556)), closes [#460](https://github.com/BRIKEV/twd/issues/460)
* chore(deps-dev): bump @testing-library/jest-dom from 7.0.1 to 8.0.0 (#453) ([2b9bc5a](https://github.com/BRIKEV/twd/commit/2b9bc5aaac0e98abf561fc2183f4f57e180a62a7)), closes [#453](https://github.com/BRIKEV/twd/issues/453)
* chore(deps-dev): bump cross-spawn from 7.0.6 to 7.1.2 (#461) ([4a17524](https://github.com/BRIKEV/twd/commit/4a1752424137dbdd33b1930637c9f4c5e959d283)), closes [#461](https://github.com/BRIKEV/twd/issues/461)
* chore(deps-dev): bump eslint from 10.14.0 to 10.15.0 (#456) ([ea05777](https://github.com/BRIKEV/twd/commit/ea057777cd5389a77f0ff43fc6f6aaa47fc506a7)), closes [#456](https://github.com/BRIKEV/twd/issues/456)
* chore(deps-dev): bump globals from 17.13.0 to 17.14.0 (#449) ([0118b49](https://github.com/BRIKEV/twd/commit/0118b49b9728f2cfd255b6f9072d6333df2eb3b2)), closes [#449](https://github.com/BRIKEV/twd/issues/449)
* chore(deps-dev): bump lint-staged from 17.6.0 to 17.6.1 (#450) ([b968ef5](https://github.com/BRIKEV/twd/commit/b968ef5157bc338577978caf47b710d36883d5dd)), closes [#450](https://github.com/BRIKEV/twd/issues/450)
* chore(deps-dev): bump lint-staged from 17.6.1 to 17.6.2 (#454) ([556c7bd](https://github.com/BRIKEV/twd/commit/556c7bddb6fa0d2c35b8b092521571cef5871c74)), closes [#454](https://github.com/BRIKEV/twd/issues/454)
* chore(deps-dev): bump prettier from 3.9.10 to 3.10.1 (#451) ([b2b560f](https://github.com/BRIKEV/twd/commit/b2b560fa8ca74163905d56ddd8daaea05c9262d6)), closes [#451](https://github.com/BRIKEV/twd/issues/451)
* chore(deps-dev): bump the vitest group across 1 directory with 2 updates (#457) ([de32a1b](https://github.com/BRIKEV/twd/commit/de32a1b5bba936a1f728d72a9cac1682ff053867)), closes [#457](https://github.com/BRIKEV/twd/issues/457)
* chore(deps-dev): bump the vitest group with 2 updates (#448) ([9aca9b5](https://github.com/BRIKEV/twd/commit/9aca9b5a0294fba5505995f51bdc0ba1db0a51ca)), closes [#448](https://github.com/BRIKEV/twd/issues/448)
* chore(deps-dev): bump typescript-eslint from 8.72.2 to 8.73.0 (#452) ([b83eb1e](https://github.com/BRIKEV/twd/commit/b83eb1e6fe5a12facf16e3a38d3911395c8b1d39)), closes [#452](https://github.com/BRIKEV/twd/issues/452)
* chore(deps): bump @testing-library/user-event from 14.6.8 to 14.6.13 (#455) ([85b08f9](https://github.com/BRIKEV/twd/commit/85b08f9b8ddaba5e2ad962b1d7043ce393fe3fd2)), closes [#455](https://github.com/BRIKEV/twd/issues/455)

**Vite plugin registry.** `package.json` now carries the `vite-plugin` keyword and a `compatiblePackages` entry declaring Vite 5 to 8, so [registry.vite.dev](https://registry.vite.dev) can list the plugins exported from `twd-js/vite-plugin`. All four plugins were checked against the latest patch of each of those majors.

**No runtime changes.** Nothing in the library's code changed since 1.14.0. The README on npm now uses the twd-ai 2.0 skill names (`/twd:twd-setup` in Claude Code, `/twd-setup` in other agents).

## <small>1.14.0 (2026-11-20)</small>

* feat: responsive testing with named viewports and an overlay sidebar (#445) ([17bdaac](https://github.com/BRIKEV/twd/commit/17bdaac54599edc30ed73092cf4a640e0279086c)), closes [#444](https://github.com/BRIKEV/twd/issues/444)
* feat(runner): make TestRunner#viewportScope public for headless runners (#446) ([7f1877f](https://github.com/BRIKEV/twd/commit/7f1877f4a55611330a711e6da641a58523223f70)), closes [#446](https://github.com/BRIKEV/twd/issues/446)

**Responsive testing.** Declare named viewports in the `twd()` plugin or `initTWD` (`viewports: { mobile: { maxWidth: 767 }, desktop: { minWidth: 1024 } }`) and tag a test or suite with `{ viewport: 'mobile' }`. Run All runs only the tests that match the current window width; the others stay in the list, greyed out with a badge, and still run from their own play button. The sidebar shows the current viewport in a chip and becomes an overlay on narrow windows, so the app keeps its real width. Apps without viewports behave as before. Docs: Responsive Testing.

**Rules button hidden by default.** The mock rules button in the sidebar header is now behind a new `mockRules` option (default `false`) on `TWDSidebar`, `initTWD` and the `twd()` plugin. Pass `mockRules: true` to bring it back.

**For headless runners.** `TestRunner#viewportScope(options?)` returns the ids a run would execute at the current width, or for a named viewport, so tools like twd-cli can run every viewport in one session.

## <small>1.13.0 (2026-11-18)</small>

* feat: publish a browser global build loadable with a classic script tag (#441) ([d6eb60b](https://github.com/BRIKEV/twd/commit/d6eb60b7f654652d752b8c411aa919652fad3424)), closes [#440](https://github.com/BRIKEV/twd/issues/440)
* chore: remove unused Claude Code agents (#442) ([217ce54](https://github.com/BRIKEV/twd/commit/217ce5464a8c1440e00fcafda29fd77a64d779a7)), closes [#442](https://github.com/BRIKEV/twd/issues/442)

**Browser global build.** `dist/twd.global.js` is an IIFE that puts the API on `window.TWD` (`initTWD`, `twd`, `userEvent`, `screenDom`, `screenDomGlobal`, `expect`, `describe`, `it`, `beforeEach`, `afterEach`) and loads with a classic `<script>` tag, for pages that block import maps and module scripts. Request mocking is not supported in this build, so use `serviceWorker: false`. The bare unpkg and jsdelivr URLs now serve this file. The ESM and CJS outputs are unchanged.

## <small>1.12.2 (2026-11-16)</small>

* fix: publish type declarations that resolve under node16/nodenext (#436) ([e1ab3b4](https://github.com/BRIKEV/twd/commit/e1ab3b46a0e8854e98baba6c42cc1e433b1c79e9)), closes [#434](https://github.com/BRIKEV/twd/issues/434)
* docs(twd-ai): setup eval now checks the mock service worker (#435) ([bfd26ee](https://github.com/BRIKEV/twd/commit/bfd26ee27eb7402c5404f06525a558414e0cc640)), closes [#435](https://github.com/BRIKEV/twd/issues/435)
* docs: fix landing accessibility issues and VideoObject structured data (#425) ([38cf9e6](https://github.com/BRIKEV/twd/commit/38cf9e6b59aeb77d9c4dd0f34b9afc99373aa82a)), closes [#425](https://github.com/BRIKEV/twd/issues/425)
* docs: add a support page and replace the Calendly booking with hello@twd.dev (#420) ([ab885ca](https://github.com/BRIKEV/twd/commit/ab885ca9546bb485e8bc7a67fceafa6984077a6f)), closes [#420](https://github.com/BRIKEV/twd/issues/420)
* chore: upgrade TypeScript to 6.0.3 (#437) ([3988883](https://github.com/BRIKEV/twd/commit/3988883b6a90555af981884f12b25a671a5c5519)), closes [#437](https://github.com/BRIKEV/twd/issues/437)
* chore(deps): bump preact from 11.0.0 to 11.1.0 (#422) ([1483b3e](https://github.com/BRIKEV/twd/commit/1483b3eba0ce5be5fa407e94fbe838c8ddb8ccca)), closes [#422](https://github.com/BRIKEV/twd/issues/422)
* chore(deps-dev): bump jsdom from 30.1.3 to 31.0.1 (#438) ([ef8ce09](https://github.com/BRIKEV/twd/commit/ef8ce095581255c692dab9fa433e197c14b72fd4)), closes [#438](https://github.com/BRIKEV/twd/issues/438)
* chore(deps-dev): bump the vitest group across 1 directory with 3 updates (#430) ([64f686b](https://github.com/BRIKEV/twd/commit/64f686bbe05f80be3e0a404391ddce6b274694d7)), closes [#430](https://github.com/BRIKEV/twd/issues/430)
* chore(deps-dev): bump vite from 8.3.5 to 8.3.8 (#432) ([b75f53e](https://github.com/BRIKEV/twd/commit/b75f53e2db63f63f1852f6c544fd8f5ad6900249)), closes [#432](https://github.com/BRIKEV/twd/issues/432)
* chore(deps-dev): bump typescript-eslint from 8.72.1 to 8.72.2 (#433) ([9cbde9e](https://github.com/BRIKEV/twd/commit/9cbde9e9f63d20dd0abd54b9e08709228ff3fd8f)), closes [#433](https://github.com/BRIKEV/twd/issues/433)
* chore(deps-dev): bump @vitejs/plugin-react from 6.2.1 to 6.3.0 (#431) ([cf9deb5](https://github.com/BRIKEV/twd/commit/cf9deb5a0c5cfeacd2ecb18c1e4b4293f300fb52)), closes [#431](https://github.com/BRIKEV/twd/issues/431)
* chore(deps-dev): bump vitepress from 2.0.0-alpha.20 to 2.0.0-alpha.21 (#429) ([5e258d3](https://github.com/BRIKEV/twd/commit/5e258d3a0a0909d7fece30ef3267a4ae7e2366d1)), closes [#429](https://github.com/BRIKEV/twd/issues/429)
* chore(deps-dev): bump @vitejs/plugin-react from 6.1.2 to 6.2.1 (#427) ([7fd9afa](https://github.com/BRIKEV/twd/commit/7fd9afa350a0152452961cb4ffc018f5d7a14a4b)), closes [#427](https://github.com/BRIKEV/twd/issues/427)
* chore(deps-dev): bump eslint from 10.13.0 to 10.14.0 (#426) ([e0251ac](https://github.com/BRIKEV/twd/commit/e0251ac20d2976aa3f6d9b703c20a21e26a4ee47)), closes [#426](https://github.com/BRIKEV/twd/issues/426)
* chore(deps-dev): bump vite from 8.3.4 to 8.3.5 (#424) ([b46c0dc](https://github.com/BRIKEV/twd/commit/b46c0dc37e182466ca63cf8d03e709c47fce4f59)), closes [#424](https://github.com/BRIKEV/twd/issues/424)
* chore(deps-dev): bump typescript-eslint from 8.71.2 to 8.72.1 (#423) ([773b476](https://github.com/BRIKEV/twd/commit/773b4760cf435cafba8ab055acbf57b728f8fb2d)), closes [#423](https://github.com/BRIKEV/twd/issues/423)
* chore(deps-dev): bump eslint from 10.9.1 to 10.13.0 (#421) ([68ddc33](https://github.com/BRIKEV/twd/commit/68ddc3336d6c3dae23bea8f5ab5c5d128ed5c4f7)), closes [#421](https://github.com/BRIKEV/twd/issues/421)

**Types under `node16` and `nodenext`.** Most exports (`twd`, `screenDom`, `userEvent`, the vite-plugin exports, `MockedComponent`, and others) resolved to `any` under `moduleResolution` `node16` or `nodenext`. This regressed in 1.7.3 and is fixed in this release. The `twd-js/bundled` types now ship as `dist/bundled.d.mts`. The `package.json` export is updated, so `import ... from 'twd-js/bundled'` needs no change.

## <small>1.12.1 (2026-10-30)</small>

* fix: remove mock-sw.js from the real build output in removeMockServiceWorker (#419) ([577b089](https://github.com/BRIKEV/twd/commit/577b0891112efdd124993cedc84f6e7a4cf7aa73)), closes [#419](https://github.com/BRIKEV/twd/issues/419)
* docs: replace the three analysis skill pages with how the skills are tested (#417) ([fad5e52](https://github.com/BRIKEV/twd/commit/fad5e525f42adefc145f9b6b2a7087aae18698f5)), closes [#417](https://github.com/BRIKEV/twd/issues/417)
* docs: add Where TWD Fits page with the Testing Trophy (#409) ([cfc6dbe](https://github.com/BRIKEV/twd/commit/cfc6dbe3882b11670d22bc33ddaaa503718f18ae)), closes [#409](https://github.com/BRIKEV/twd/issues/409)
* docs: link the live tour at try.twd.dev (#408) ([0da1f75](https://github.com/BRIKEV/twd/commit/0da1f75df229098e9c64248c11d75e7432190018)), closes [#408](https://github.com/BRIKEV/twd/issues/408)
* chore(deps-dev): bump lint-staged from 17.2.0 to 17.6.0 (#416) ([ea4280e](https://github.com/BRIKEV/twd/commit/ea4280e7bb8844bd0327d31a1520ec929de9b6c3)), closes [#416](https://github.com/BRIKEV/twd/issues/416)
* chore(deps): bump @testing-library/user-event from 14.6.6 to 14.6.8 (#415) ([0c0ddc9](https://github.com/BRIKEV/twd/commit/0c0ddc9bb814cb81e773812c6dfe72198dd02676)), closes [#415](https://github.com/BRIKEV/twd/issues/415)
* chore(deps-dev): bump vite-plugin-dts from 5.0.3 to 5.1.2 (#414) ([62855b0](https://github.com/BRIKEV/twd/commit/62855b0026dbf779a7f02e03fae721b2d9c4d8be)), closes [#414](https://github.com/BRIKEV/twd/issues/414)
* chore(deps-dev): bump prettier from 3.9.9 to 3.9.10 (#413) ([4789bc3](https://github.com/BRIKEV/twd/commit/4789bc3ff5d5e98bc9791b6e3dc1b043bb8328f1)), closes [#413](https://github.com/BRIKEV/twd/issues/413)
* chore(deps-dev): bump vite in /examples/vue-twd-example (#411) ([62287d6](https://github.com/BRIKEV/twd/commit/62287d6a56934c8c328e74d45d66f9e789a05a04)), closes [#411](https://github.com/BRIKEV/twd/issues/411)
* chore(deps-dev): bump vite from 8.2.1 to 8.3.4 (#410) ([e491da9](https://github.com/BRIKEV/twd/commit/e491da9655bbd58c3615482f87e5356582f468dd)), closes [#410](https://github.com/BRIKEV/twd/issues/410)

**Re-run `npx twd-js init public` after upgrading.** The worker itself did not change, but it carries the version number, so a 1.12.0 `mock-sw.js` logs a version mismatch warning with 1.12.1.

**`removeMockServiceWorker()` removes the worker from the real build output.** It used to delete a hardcoded `dist/mock-sw.js` relative to the working directory, so a custom `build.outDir`, React Router v7 framework mode (`build/client`), or a build run from another directory shipped the worker to production while logging `🧹 No mock-sw.js found in build`. It now removes the file from the output directory of each build, skips server builds silently, and warns when a client build has no worker instead of reporting success.

**Custom worker paths.** If you serve the worker from a custom `serviceWorkerUrl`, pass the same path: `removeMockServiceWorker({ fileName: 'workers/mock-sw.js' })`.

**Nuxt** copies `public/` outside the Vite build, so the plugin cannot see the file there and prints a warning. Remove it in the build script instead: `nuxt build && rm -f .output/public/mock-sw.js`.

**Commit or gitignore `mock-sw.js`.** Getting started now explains both options. Committing it, with `removeMockServiceWorker()` in your Vite config, is the recommended one.

## <small>1.12.0 (2026-10-19)</small>

* feat(mocking): wait for the service worker ack instead of a fixed 100ms (#398) ([7d09420](https://github.com/BRIKEV/twd/commit/7d094204e73d2730e11a10742cdc8aa1b19be541)), closes [#398](https://github.com/BRIKEV/twd/issues/398)
* feat(mocking): resolve waitForRequest on the hit, ignore hits on replaced rules (#399) ([7d09420](https://github.com/BRIKEV/twd/commit/7d094204e73d2730e11a10742cdc8aa1b19be541)), closes [#399](https://github.com/BRIKEV/twd/issues/399)
* fix(mocking): wait for a busy worker, let the response render after waitForRequest (#401) ([7d09420](https://github.com/BRIKEV/twd/commit/7d094204e73d2730e11a10742cdc8aa1b19be541)), closes [#401](https://github.com/BRIKEV/twd/issues/401)
* fix: 3s defaults for waitForRequest and url().should(), a throwing afterEach no longer ends the run (#402) ([7d09420](https://github.com/BRIKEV/twd/commit/7d094204e73d2730e11a10742cdc8aa1b19be541)), closes [#402](https://github.com/BRIKEV/twd/issues/402)
* fix(url): pass url().should() when a retry passes (#400) ([7d09420](https://github.com/BRIKEV/twd/commit/7d094204e73d2730e11a10742cdc8aa1b19be541)), closes [#400](https://github.com/BRIKEV/twd/issues/400)
* docs: make findBy the default query and getBy waitFor-only (#395) ([5e7f076](https://github.com/BRIKEV/twd/commit/5e7f076f4da35429d3a02ebb653e1ab76297898b)), closes [#395](https://github.com/BRIKEV/twd/issues/395)
* docs: link the TWD YouTube channel (#394) ([4f5637a](https://github.com/BRIKEV/twd/commit/4f5637ac79c983bb7a429c760e3f832bf3b98ade)), closes [#394](https://github.com/BRIKEV/twd/issues/394)
* docs: use hello@twd.dev as the contact email (#393) ([05f47e1](https://github.com/BRIKEV/twd/commit/05f47e131d6cc60c57aa24355962010d466eab3a)), closes [#393](https://github.com/BRIKEV/twd/issues/393)
* docs: use "Test While Developing" consistently (#392) ([a9e4998](https://github.com/BRIKEV/twd/commit/a9e49981e0d64285fb3663b06c50307396d7f579)), closes [#392](https://github.com/BRIKEV/twd/issues/392)
* docs: add Open Source Accessibility Framework badge to README ([c6c8a33](https://github.com/BRIKEV/twd/commit/c6c8a331dd8c371619a73b10226f71a7878bd595))
* docs: note un-awaited async code in tests as the likely cause of flakiness (#398) ([7d09420](https://github.com/BRIKEV/twd/commit/7d094204e73d2730e11a10742cdc8aa1b19be541)), closes [#398](https://github.com/BRIKEV/twd/issues/398)
* chore(deps-dev): bump the vitest group with 2 updates (#407) ([c3d83d1](https://github.com/BRIKEV/twd/commit/c3d83d1eb5fd0b36d99b26ef0cd17f2258938f5c)), closes [#407](https://github.com/BRIKEV/twd/issues/407)
* chore(deps-dev): bump jsdom from 30.1.2 to 30.1.3 (#406) ([1e5f877](https://github.com/BRIKEV/twd/commit/1e5f877babb42189369dca5d582a61faf8e7723b)), closes [#406](https://github.com/BRIKEV/twd/issues/406)
* chore(deps-dev): bump @vitejs/plugin-react from 6.1.1 to 6.1.2 (#405) ([e7bb208](https://github.com/BRIKEV/twd/commit/e7bb20844e36b0b342383df9fdee0a65739b5588)), closes [#405](https://github.com/BRIKEV/twd/issues/405)
* chore(deps-dev): bump typescript-eslint from 8.70.0 to 8.71.2 (#404) ([5bd4398](https://github.com/BRIKEV/twd/commit/5bd4398fbc5a61bf22fd91d63a41d2913d60b396)), closes [#404](https://github.com/BRIKEV/twd/issues/404)
* chore(deps-dev): bump globals from 17.12.0 to 17.13.0 (#403) ([7c7fd41](https://github.com/BRIKEV/twd/commit/7c7fd413900f866b776d52b9e730284381c5e1f4)), closes [#403](https://github.com/BRIKEV/twd/issues/403)

**Update your service worker: `npx twd-js init public`.** The speedups in this release need the new `mock-sw.js`. With an outdated one everything keeps working as before, without the speedup: each `mockRequest` waits 100ms and the page warns once.

**Faster mocking.** `mockRequest` no longer sleeps 100ms after every call: it resolves as soon as the service worker confirms the rule is stored, and keeps waiting while the worker is busy instead of guessing. `waitForRequest` resolves when the request happens instead of on the next 100ms polling tick. On real suites this cut test time by about 20% and removed retries in CI.

**`waitForRequest` waits for the request, not for the UI.** It resolves once the request happened, plus two frames for the response to reach the app. If the app processes the response asynchronously, the screen can update later. Wait for the UI with `findBy*` or `twd.waitFor`, put the expected state in the query (`findByRole("button", { name: "2", current: "page" })`), and check `getRequestCount` inside `twd.waitFor` right after a UI change, since the count can lag one hit behind.

**3000ms defaults, like `findBy*`.** `twd.waitForRequest()` now waits up to 3000ms by default (was 1000ms) and `twd.url().should()` up to 3000ms (was 500ms). Tests that pass are not slower, and explicit `retries` / `retryDelay` are respected.

**If a test turns flaky after upgrading, look for un-awaited async code.** The old 100ms sleep in `mockRequest` gave async work the test did not await (a `logout()` or storage cleanup in `beforeEach`, a helper at the end of a test) time to finish by luck. Await it (`beforeEach(async () => { await logout(); })`); `@typescript-eslint/no-floating-promises` on your test files catches it.

**A throwing `afterEach` no longer ends the run.** It fails that test, which is retried like any failure, and the run continues. A passing test whose `afterEach` throws is no longer reported as passed.

**Re-mocking an alias is reliable.** A request for a rule that was replaced under the same alias can no longer mark the new rule as executed.

**`twd.url().should()` retries work.** An assertion that failed on the first attempt and passed on a retry used to throw anyway.

**`mock-sw.js` is now readable.** It is built unminified, with a header naming the version and how to regenerate it.

## <small>1.11.0 (2026-10-12)</small>

* ci: minimum supported Node is now 20, `engines.node` raised from `>=16` to `>=20` (#385) ([325152d](https://github.com/BRIKEV/twd/commit/325152d56afce554bbcea3b6f7603cdd53f89927)), closes [#385](https://github.com/BRIKEV/twd/issues/385)
* chore(deps): bump preact from 10.29.8 to 11.0.0 (#372) ([a271782](https://github.com/BRIKEV/twd/commit/a271782810cf0c3c1878af0b2b7ee495c2599a52)), closes [#372](https://github.com/BRIKEV/twd/issues/372)
* chore(deps): bump chai from 6.2.2 to 6.3.0 (#389) ([6cbcd92](https://github.com/BRIKEV/twd/commit/6cbcd925062f7781a3c0b2d20fee51e96b17a6cf)), closes [#389](https://github.com/BRIKEV/twd/issues/389)
* chore(deps): bump @testing-library/dom from 10.4.1 to 10.4.2 (#388) ([49a5449](https://github.com/BRIKEV/twd/commit/49a5449de5d8a87afc7439396b2cb0b07bc7feb5)), closes [#388](https://github.com/BRIKEV/twd/issues/388)
* docs: add a Linting page for twd-lint (#381) ([2e1094b](https://github.com/BRIKEV/twd/commit/2e1094bf47116156236ee371a29832e7448ef4c1)), closes [#381](https://github.com/BRIKEV/twd/issues/381)
* docs: AI agents section, headless twd-cli loop by default, relay as opt-in (#363) ([a018387](https://github.com/BRIKEV/twd/commit/a018387fed9d3746432c2e5962eb576016422fff)), closes [#363](https://github.com/BRIKEV/twd/issues/363)
* docs: refresh the README for the current TWD positioning (#390) ([35cddbf](https://github.com/BRIKEV/twd/commit/35cddbfb03009843178711eab5399e59e2cbf600)), closes [#390](https://github.com/BRIKEV/twd/issues/390)
* docs: fix inconsistencies across the guides and API reference (#379) ([94dfae2](https://github.com/BRIKEV/twd/commit/94dfae2812e227207e5731daf17704efc12de01b)), closes [#379](https://github.com/BRIKEV/twd/issues/379)
* ci: test on Node 22/24/26, add a Node 20 consumer smoke job, group Dependabot updates (#385) ([325152d](https://github.com/BRIKEV/twd/commit/325152d56afce554bbcea3b6f7603cdd53f89927)), closes [#385](https://github.com/BRIKEV/twd/issues/385)
* chore(deps-dev): dev dependency bumps, including vitest 5, jsdom 30, prettier 3.9.9, typescript-eslint 8.70, vitepress 2.0.0-alpha.20 and @testing-library/react 16.3.3 (#360, #366, #369, #370, #377, #382, #383, #386, #387)

**Minimum Node is now 20.** `engines.node` moves from `>=16` to `>=20`. The CLI (`npx twd-js init`) and the Vite plugin are now checked on Node 20 in CI, by installing the packed tarball on that version. The test suite itself runs on Node 22, 24 and 26, because the Vitest and jsdom toolchain needs Node 22 or newer. Older Node versions will probably still work, but they are no longer tested. npm and pnpm only warn when the engines range does not match. Yarn 1 users on Node below 20 need `--ignore-engines`.

**Preact 11 in the bundle.** `twd-js/bundled` ships Preact, which renders the sidebar for Vue, Angular, Solid and other non-React setups. That bundle moves from Preact 10 to Preact 11. There is no API change for TWD users.

## <small>1.10.1 (2026-09-20)</small>

* fix(vite-plugin): pre-bundle the deps Vite's scanner cannot reach (#354) ([25f13dd](https://github.com/BRIKEV/twd/commit/25f13dd)), closes [#354](https://github.com/BRIKEV/twd/issues/354)
* ci: publish with npm Trusted Publishing instead of an NPM_TOKEN (#355) ([5e11d0c](https://github.com/BRIKEV/twd/commit/5e11d0c)), closes [#355](https://github.com/BRIKEV/twd/issues/355)
* docs: make mocking examples follow our own selector guidance (#348) ([5b2a8fb](https://github.com/BRIKEV/twd/commit/5b2a8fb)), closes [#348](https://github.com/BRIKEV/twd/issues/348)
* docs: recording page for twd-cli 1.7.0/1.8.0, and the record action (#347) ([205a09d](https://github.com/BRIKEV/twd/commit/205a09d)), closes [#347](https://github.com/BRIKEV/twd/issues/347)
* chore: dependencies (8 dependabot bumps)

**Why the plugin fix matters in CI and nowhere else.** The `twd()` Vite plugin
builds an import edge Vite cannot follow: the scanner walks real files, so it
never enters the virtual module that imports `twd-js/bundled`, nor the test
files behind that module's `import.meta.glob`, which import `twd-js` and
`twd-js/runner`. Vite discovered all three while the browser was already
loading the page and full-reloaded once per discovery. On a warm dev machine
that is a flicker nobody notices. Under a headless runner the page reloads out
from under the run, which fails on `Waiting for selector #twd-sidebar-root` and
blames the sidebar for something the sidebar did not do. An empty
`node_modules/.vite` is the trigger, so it landed on every CI run and on no
local one. The plugin now declares those three entries in `config()`, which
pre-bundles them at server start; Vite merges the hook's return into the user's
config, so an existing `optimizeDeps.include` survives.

**Publishing now takes two steps.** The release workflow authenticates with npm
Trusted Publishing (a short-lived GitHub OIDC token, no `NPM_TOKEN`) and runs
`npm stage publish`, which uploads the tarball and defers proof-of-presence. A
green workflow means the version is staged, not live: it goes live on approval
in npm's UI or with `npm stage approve`. Nothing changes for anyone installing
the package.

## <small>1.10.0 (2026-09-06)</small>

* feat(matchLayout): layout snapshots, in the browser, with no SaaS account and no containers (#337) ([8ab683e](https://github.com/BRIKEV/twd/commit/8ab683e)), closes [#337](https://github.com/BRIKEV/twd/issues/337)
* feat(matchLayout): `twd.matchLayout(el, name)` captures a DOM node to an anchored grid of bits and compares it against a committed `.snap` reference, throwing when the geometry moved. It watches **geometry, not appearance**: a changed string or a shifted colour is invisible to it on purpose, because `twd.should` already covers content
* feat(matchLayout): the reference is a text file you commit, with an ASCII preview inside it, so a layout change is reviewable in a pull request without opening an image
* feat(matchLayout): a new `twdSnapshot()` Vite plugin does the file I/O, since a browser cannot. It holds no snapshot policy: every decision lives in `matchLayout`
* feat(matchLayout): snapshots are **skipped in the sidebar by default**. The sidebar resizes the page and a developer's window is an arbitrary size, so a reference created there would fail for everyone else. `twdSnapshot({ debug: true })` opts in locally, and `twd-cli` 1.6.0 or newer is what actually decides a snapshot
* feat(sidebar): an execution speed selector, and pacing state moved somewhere every bundle can see it. `pace.ts` kept the value in module scope, but the module ships in more than one bundle, so a pace set from the sidebar never reached the copy the runner reads (#340) ([1e701be](https://github.com/BRIKEV/twd/commit/1e701be)), closes [#340](https://github.com/BRIKEV/twd/issues/340)
* feat(diagnostics): a failing test now reports the route it was on and which mock rules never fired, as plain data the reporter renders (#335) ([a43bd9d](https://github.com/BRIKEV/twd/commit/a43bd9d)), closes [#335](https://github.com/BRIKEV/twd/issues/335)
* fix(matchLayout): externalise `node:` prefixed builtins so `twdSnapshot` loads at all. `rollupOptions.external` listed only the unprefixed `fs` and `path`, so rolldown bundled them and emitted broken interop, and any app using the plugin died on startup with `l.default.resolve is not a function` (#339) ([6470a11](https://github.com/BRIKEV/twd/commit/6470a11)), closes [#339](https://github.com/BRIKEV/twd/issues/339)
* fix(matchLayout): the failure message says where the layout moved again, with the diff map restored
* feat: **`twd.viewport()` and `twd.resetViewport()` are removed** (#338) ([e475acf](https://github.com/BRIKEV/twd/commit/e475acf)), closes [#338](https://github.com/BRIKEV/twd/issues/338)
* docs: a Layout Snapshots (beta) page, and the API reference entry for `matchLayout`
* chore: dependencies (14 dependabot bumps)

**Removal, and why this is not a major.** `twd.viewport()` shipped in 1.6.0 as a
beta and did not survive contact with real users. It simulated a viewport by
constraining the body, overriding `innerWidth`, `innerHeight` and `matchMedia`,
and rewriting CSS `@media` rules by hand at runtime, and that machinery did not
hold up in practice. Anyone calling `twd.viewport()` or `twd.resetViewport()`
has to drop those calls. We are not cutting a major for it because usage of the
command is effectively nil, and we would rather start the responsive story from
a clean slate than keep a method that makes people think the problem is solved.

**Layout snapshots ship as a beta feature.** They are strictly additive: without
`matchLayout` in a test nothing changes, and in the sidebar they are skipped
unless you ask for them. What may still change is the `.snap` format and the
API. Deciding a snapshot needs `twd-cli` 1.6.0 or newer.

## <small>1.9.0 (2026-07-28)</small>

* feat(pace): command pacing for recorded runs (#316) ([3aeceb4](https://github.com/BRIKEV/twd/commit/3aeceb4)), closes [#316](https://github.com/BRIKEV/twd/issues/316)
* feat(pace): `window.__twdSetPace(ms)` spaces out the in-page command loop, so `twd-cli --record` produces a watchable video at full frame rate rather than a one second blur. Typing is spaced per keystroke too, via a derived delay, so text appears character by character
* feat(pace): a tooling hook, not public API. It is not exported from the package entry point and is not on the `twd` object, so it cannot be left in a spec file and silently slow CI. With pacing off a run allocates no promise and schedules no timer
* feat(docs): landing hero video (twd.dev + twd-js page) (#298) ([5ba68be](https://github.com/BRIKEV/twd/commit/5ba68be)), closes [#298](https://github.com/BRIKEV/twd/issues/298)
* feat: file upload example (#299) ([c9ff208](https://github.com/BRIKEV/twd/commit/c9ff208)), closes [#299](https://github.com/BRIKEV/twd/issues/299)
* fix(docs): quote api-mocking frontmatter description to fix YAML parse ([e7290aa](https://github.com/BRIKEV/twd/commit/e7290aa))
* docs: CDN installation for Vanilla JS and HTMX (#307) ([83e713c](https://github.com/BRIKEV/twd/commit/83e713c)), closes [#307](https://github.com/BRIKEV/twd/issues/307)
* docs: add AI agent-loop video to landing + AI docs, optimize media (#310) ([f667d6b](https://github.com/BRIKEV/twd/commit/f667d6b)), closes [#310](https://github.com/BRIKEV/twd/issues/310)
* docs(seo): add auto-generated llms-full.txt for AI ingestion (#309) ([3c0792c](https://github.com/BRIKEV/twd/commit/3c0792c)), closes [#309](https://github.com/BRIKEV/twd/issues/309)
* docs(seo): broaden framework support messaging + add structured data (#308) ([ac4fb5f](https://github.com/BRIKEV/twd/commit/ac4fb5f)), closes [#308](https://github.com/BRIKEV/twd/issues/308)
* docs(community): add twd-cells (Open Cells) example repository ([7f3bb5d](https://github.com/BRIKEV/twd/commit/7f3bb5d))
* docs: fix CRA guide with initTWD setup and add CRA example repo ([9bd5c2b](https://github.com/BRIKEV/twd/commit/9bd5c2b))
* docs: replace inaccurate "Mock Service Worker" brand references ([e218779](https://github.com/BRIKEV/twd/commit/e218779))
* docs: add RLinV1 as a contributor for doc (#306) ([1bc0a75](https://github.com/BRIKEV/twd/commit/1bc0a75))
* chore: dependencies (16 dependabot bumps)

Pacing needs `twd-cli` 1.4.0 or newer to drive it from `--record-pace`. Older
`twd-cli` versions are unaffected.

## <small>1.8.2 (2026-07-01)</small>

* fix(a11y): address audit findings on docs site + sidebar (#267) ([173d5a4](https://github.com/BRIKEV/twd/commit/173d5a4)), closes [#267](https://github.com/BRIKEV/twd/issues/267)
* fix: dependencies ([612135c](https://github.com/BRIKEV/twd/commit/612135c))
* docs(community): add Commit Conf talk video ([3ec7035](https://github.com/BRIKEV/twd/commit/3ec7035))
* docs(ci): add experimental cross-browser (twd-runner) section (#288) ([3db4d68](https://github.com/BRIKEV/twd/commit/3db4d68)), closes [#288](https://github.com/BRIKEV/twd/issues/288)
* docs: prioritize Testing Library findBy queries in writing-tests ([61bc05c](https://github.com/BRIKEV/twd/commit/61bc05c))
* docs: add accessibility statement page (#279) ([ee776e2](https://github.com/BRIKEV/twd/commit/ee776e2)), closes [#279](https://github.com/BRIKEV/twd/issues/279)
* docs: add Nuxt as a supported SSR framework ([19eaa9f](https://github.com/BRIKEV/twd/commit/19eaa9f))
* chore(deps): bump uuid and istanbul-lib-processinfo (#289) ([18ce298](https://github.com/BRIKEV/twd/commit/18ce298)), closes [#289](https://github.com/BRIKEV/twd/issues/289)
* chore(deps): bump preact from 10.29.2 to 10.29.3 (#285) ([1c1e02f](https://github.com/BRIKEV/twd/commit/1c1e02f)), closes [#285](https://github.com/BRIKEV/twd/issues/285)
* chore(deps): bump form-data in /examples/twd-test-app (#277) ([694ba91](https://github.com/BRIKEV/twd/commit/694ba91)), closes [#277](https://github.com/BRIKEV/twd/issues/277)
* chore(deps): bump react-router in /examples/twd-test-app (#276) ([08555f4](https://github.com/BRIKEV/twd/commit/08555f4)), closes [#276](https://github.com/BRIKEV/twd/issues/276)
* chore(deps-dev): bump conventional-changelog from 7.2.0 to 8.0.0 (#286) ([c13dc85](https://github.com/BRIKEV/twd/commit/c13dc85)), closes [#286](https://github.com/BRIKEV/twd/issues/286)
* chore(deps-dev): bump globals from 17.6.0 to 17.7.0 (#287) ([80426bd](https://github.com/BRIKEV/twd/commit/80426bd)), closes [#287](https://github.com/BRIKEV/twd/issues/287)
* chore(deps-dev): bump eslint from 10.5.0 to 10.6.0 (#284) ([a25f169](https://github.com/BRIKEV/twd/commit/a25f169)), closes [#284](https://github.com/BRIKEV/twd/issues/284)
* chore(deps-dev): bump lint-staged from 17.0.7 to 17.0.8 (#283) ([1a9ff85](https://github.com/BRIKEV/twd/commit/1a9ff85)), closes [#283](https://github.com/BRIKEV/twd/issues/283)
* chore(deps-dev): bump eslint from 10.4.1 to 10.5.0 (#281) ([f0aae67](https://github.com/BRIKEV/twd/commit/f0aae67)), closes [#281](https://github.com/BRIKEV/twd/issues/281)
* chore(deps-dev): bump @vitest/coverage-v8 from 4.1.8 to 4.1.9 (#280) ([0e9ce25](https://github.com/BRIKEV/twd/commit/0e9ce25)), closes [#280](https://github.com/BRIKEV/twd/issues/280)
* chore(deps-dev): bump undici from 7.25.0 to 7.28.0 (#278) ([256d642](https://github.com/BRIKEV/twd/commit/256d642)), closes [#278](https://github.com/BRIKEV/twd/issues/278)
* chore(deps-dev): bump vite in /examples/tutorial-example (#275) ([8aed469](https://github.com/BRIKEV/twd/commit/8aed469)), closes [#275](https://github.com/BRIKEV/twd/issues/275)
* chore(deps-dev): bump vite in /examples/twd-test-app (#274) ([2605601](https://github.com/BRIKEV/twd/commit/2605601)), closes [#274](https://github.com/BRIKEV/twd/issues/274)
* chore(deps-dev): bump vite in /examples/vue-twd-example (#273) ([097bc16](https://github.com/BRIKEV/twd/commit/097bc16)), closes [#273](https://github.com/BRIKEV/twd/issues/273)
* chore(deps-dev): bump typescript-eslint from 8.60.1 to 8.61.0 (#272) ([6f4992d](https://github.com/BRIKEV/twd/commit/6f4992d)), closes [#272](https://github.com/BRIKEV/twd/issues/272)
* chore(deps-dev): bump vite-plugin-dts from 5.0.0 to 5.0.2 (#271) ([31bb683](https://github.com/BRIKEV/twd/commit/31bb683)), closes [#271](https://github.com/BRIKEV/twd/issues/271)
* chore(deps-dev): bump prettier from 3.8.3 to 3.8.4 (#270) ([04565b5](https://github.com/BRIKEV/twd/commit/04565b5)), closes [#270](https://github.com/BRIKEV/twd/issues/270)
* chore(deps-dev): bump @vitest/eslint-plugin from 1.6.17 to 1.6.20 (#269) ([7a92160](https://github.com/BRIKEV/twd/commit/7a92160)), closes [#269](https://github.com/BRIKEV/twd/issues/269)
* chore(deps-dev): bump shell-quote in /examples/tutorial-example (#268) ([c27a224](https://github.com/BRIKEV/twd/commit/c27a224)), closes [#268](https://github.com/BRIKEV/twd/issues/268)
* chore(deps-dev): bump lint-staged from 17.0.5 to 17.0.7 (#263) ([1180412](https://github.com/BRIKEV/twd/commit/1180412)), closes [#263](https://github.com/BRIKEV/twd/issues/263)
* chore(deps-dev): bump vitest from 4.1.7 to 4.1.8 (#264) ([987a1be](https://github.com/BRIKEV/twd/commit/987a1be)), closes [#264](https://github.com/BRIKEV/twd/issues/264)
* chore(deps-dev): bump typescript-eslint from 8.60.0 to 8.60.1 (#265) ([73c9a2e](https://github.com/BRIKEV/twd/commit/73c9a2e)), closes [#265](https://github.com/BRIKEV/twd/issues/265)
* chore(deps-dev): bump @types/react from 19.2.14 to 19.2.17 (#266) ([c6cec1d](https://github.com/BRIKEV/twd/commit/c6cec1d)), closes [#266](https://github.com/BRIKEV/twd/issues/266)


## <small>1.8.1 (2026-06-05)</small>

* fix: dependencies ([7a87437](https://github.com/BRIKEV/twd/commit/7a87437))
* docs: update React Router framework mode setup ([424e861](https://github.com/BRIKEV/twd/commit/424e861))
* docs: add maintainer's Bluesky profile to community page ([a847878](https://github.com/BRIKEV/twd/commit/a847878))
* docs: rebrand homepage + sub-product landings + README (#245) ([2dd83a5](https://github.com/BRIKEV/twd/commit/2dd83a5)), closes [#245](https://github.com/BRIKEV/twd/issues/245)
* docs: add Umami analytics to docs site ([d3e3010](https://github.com/BRIKEV/twd/commit/d3e3010))
* chore(deps-dev): bump @vitejs/plugin-react from 6.0.1 to 6.0.2 (#260) ([710c8cb](https://github.com/BRIKEV/twd/commit/710c8cb)), closes [#260](https://github.com/BRIKEV/twd/issues/260)
* chore(deps-dev): bump vite from 8.0.13 to 8.0.16 (#259) ([fa5a4a1](https://github.com/BRIKEV/twd/commit/fa5a4a1)), closes [#259](https://github.com/BRIKEV/twd/issues/259)
* chore(deps-dev): bump typescript-eslint from 8.59.2 to 8.60.0 (#258) ([9d313d8](https://github.com/BRIKEV/twd/commit/9d313d8)), closes [#258](https://github.com/BRIKEV/twd/issues/258)
* chore(deps-dev): bump eslint from 10.4.0 to 10.4.1 (#257) ([4401705](https://github.com/BRIKEV/twd/commit/4401705)), closes [#257](https://github.com/BRIKEV/twd/issues/257)
* chore(deps-dev): bump eslint from 10.3.0 to 10.4.0 (#254) ([5412223](https://github.com/BRIKEV/twd/commit/5412223)), closes [#254](https://github.com/BRIKEV/twd/issues/254)
* chore(deps-dev): bump lint-staged from 17.0.4 to 17.0.5 (#253) ([ff58ce7](https://github.com/BRIKEV/twd/commit/ff58ce7)), closes [#253](https://github.com/BRIKEV/twd/issues/253)
* chore(deps-dev): bump @vitest/coverage-v8 from 4.1.6 to 4.1.7 (#252) ([d9cf0ef](https://github.com/BRIKEV/twd/commit/d9cf0ef)), closes [#252](https://github.com/BRIKEV/twd/issues/252)
* chore(deps-dev): bump vitest from 4.1.6 to 4.1.7 (#251) ([5aa226b](https://github.com/BRIKEV/twd/commit/5aa226b)), closes [#251](https://github.com/BRIKEV/twd/issues/251)
* chore(deps-dev): bump @vitest/coverage-v8 from 4.1.5 to 4.1.6 (#249) ([93fe053](https://github.com/BRIKEV/twd/commit/93fe053)), closes [#249](https://github.com/BRIKEV/twd/issues/249)
* chore(deps): bump preact from 10.29.1 to 10.29.2 (#248) ([baef435](https://github.com/BRIKEV/twd/commit/baef435)), closes [#248](https://github.com/BRIKEV/twd/issues/248)
* chore(deps-dev): bump vitest from 4.1.5 to 4.1.6 (#247) ([6043ef6](https://github.com/BRIKEV/twd/commit/6043ef6)), closes [#247](https://github.com/BRIKEV/twd/issues/247)
* chore(deps-dev): bump vite from 8.0.11 to 8.0.13 (#246) ([89dce85](https://github.com/BRIKEV/twd/commit/89dce85)), closes [#246](https://github.com/BRIKEV/twd/issues/246)
* chore(deps-dev): bump @vitest/eslint-plugin from 1.6.16 to 1.6.17 (#244) ([dc4645a](https://github.com/BRIKEV/twd/commit/dc4645a)), closes [#244](https://github.com/BRIKEV/twd/issues/244)
* chore(deps-dev): bump lint-staged from 17.0.2 to 17.0.4 (#243) ([c14281e](https://github.com/BRIKEV/twd/commit/c14281e)), closes [#243](https://github.com/BRIKEV/twd/issues/243)
* chore(deps-dev): bump vite from 8.0.10 to 8.0.11 (#242) ([aa57fa6](https://github.com/BRIKEV/twd/commit/aa57fa6)), closes [#242](https://github.com/BRIKEV/twd/issues/242)
* chore(deps): bump react-router in /examples/tutorial-example (#262) ([a3f4099](https://github.com/BRIKEV/twd/commit/a3f4099)), closes [#262](https://github.com/BRIKEV/twd/issues/262)
* chore(deps): bump react-router from 7.14.2 to 7.15.0 in /examples/twd-test-app (#261) ([539dbe4](https://github.com/BRIKEV/twd/commit/539dbe4)), closes [#261](https://github.com/BRIKEV/twd/issues/261)
* chore(deps): bump axios from 1.15.2 to 1.16.0 in /examples/twd-test-app (#256) ([b7b9046](https://github.com/BRIKEV/twd/commit/b7b9046)), closes [#256](https://github.com/BRIKEV/twd/issues/256)
* chore(deps): bump axios from 1.15.2 to 1.16.0 in /examples/tutorial-example (#255) ([cd8039e](https://github.com/BRIKEV/twd/commit/cd8039e)), closes [#255](https://github.com/BRIKEV/twd/issues/255)
* chore(deps): bump qs and express in /examples/tutorial-example (#250) ([cdcde37](https://github.com/BRIKEV/twd/commit/cdcde37)), closes [#250](https://github.com/BRIKEV/twd/issues/250)


## <small>1.8.0 (2026-05-08)</small>

* feat(plugin): export twd from twd-js/vite-plugin ([9c90803](https://github.com/BRIKEV/twd/commit/9c90803))
* feat(plugin): inject virtual init script via transformIndexHtml ([4cdc7e5](https://github.com/BRIKEV/twd/commit/4cdc7e5))
* feat(plugin): add virtual module for twd init ([4674cdb](https://github.com/BRIKEV/twd/commit/4674cdb))
* feat(plugin): scaffold twd Vite plugin (name + apply: serve) ([7da3ccd](https://github.com/BRIKEV/twd/commit/7da3ccd))
* feat: add Contacts page with pagination and loader functionality (#239) ([d22b144](https://github.com/BRIKEV/twd/commit/d22b144)), closes [#239](https://github.com/BRIKEV/twd/issues/239)
* fix(plugin): respect Vite base path in script injection and SW URL ([f3c7a00](https://github.com/BRIKEV/twd/commit/f3c7a00))
* fix(examples): use findByText for post-pagination queries to avoid CI flake ([7851b0d](https://github.com/BRIKEV/twd/commit/7851b0d))
* fix(examples): alias twd-js/bundled to dist (not source) in test app ([75f2e0d](https://github.com/BRIKEV/twd/commit/75f2e0d))
* docs: lead with twd() Vite plugin across docs site and README ([55e1d72](https://github.com/BRIKEV/twd/commit/55e1d72))
* docs(plugin): add @example for serviceWorker option in twd() JSDoc ([9ad9e40](https://github.com/BRIKEV/twd/commit/9ad9e40))
* docs: add Rober040992 as a contributor for doc (#240) ([4f9bab7](https://github.com/BRIKEV/twd/commit/4f9bab7)), closes [#240](https://github.com/BRIKEV/twd/issues/240)
* docs(community): add Roberto Gomez Fabrega to contributors table ([79c16bd](https://github.com/BRIKEV/twd/commit/79c16bd))
* docs: add better tests for pagination example ([0276d05](https://github.com/BRIKEV/twd/commit/0276d05))
* docs: add design spec for TWD Vite plugin auto-init POC ([f89ace4](https://github.com/BRIKEV/twd/commit/f89ace4))
* docs: use absolute GitHub URLs for README images and examples link ([b4278d4](https://github.com/BRIKEV/twd/commit/b4278d4))
* chore(deps): bump lint-staged to 17 and typescript-eslint patch ([b9a6daa](https://github.com/BRIKEV/twd/commit/b9a6daa))
* chore: switch tsconfig moduleResolution to Bundler ([69b2861](https://github.com/BRIKEV/twd/commit/69b2861))
* chore(examples): adopt twd() plugin in tutorial and vue examples ([4cd58f3](https://github.com/BRIKEV/twd/commit/4cd58f3))
* chore(examples): switch twd-test-app to twd() Vite plugin ([5377325](https://github.com/BRIKEV/twd/commit/5377325))
* chore(deps-dev): bump @eslint/js from 9.39.4 to 10.0.1 (#236) ([4147382](https://github.com/BRIKEV/twd/commit/4147382)), closes [#236](https://github.com/BRIKEV/twd/issues/236)
* chore(deps-dev): bump eslint from 9.39.4 to 10.3.0 (#237) ([14348da](https://github.com/BRIKEV/twd/commit/14348da)), closes [#237](https://github.com/BRIKEV/twd/issues/237)
* test(plugin): cover custom options + testFilePattern round-trip ([6adc100](https://github.com/BRIKEV/twd/commit/6adc100))


## <small>1.7.3 (2026-05-01)</small>

* feat: add hidden assertion and improve test coverage (#232) ([425dd66](https://github.com/BRIKEV/twd/commit/425dd66), closes [#232](https://github.com/BRIKEV/twd/issues/232)
* docs: add @codesthenos as a contributor ([2dde515](https://github.com/BRIKEV/twd/commit/2dde515))
* docs: add Contributors section to community page ([16f66ec](https://github.com/BRIKEV/twd/commit/16f66ec))
* docs: have length example (#230) ([130f2eb](https://github.com/BRIKEV/twd/commit/130f2eb)), closes [#230](https://github.com/BRIKEV/twd/issues/230)
* docs(landing): add Calendly CTA after FAQ section ([5614fe1](https://github.com/BRIKEV/twd/commit/5614fe1))
* chore(examples): remove unused and lint-only dependencies (#234) ([be1a152](https://github.com/BRIKEV/twd/commit/be1a152)), closes [#234](https://github.com/BRIKEV/twd/issues/234)
* chore: add eslint, prettier, husky pre-commit, and CI lint job (#233) ([a374b43](https://github.com/BRIKEV/twd/commit/a374b43)), closes [#233](https://github.com/BRIKEV/twd/issues/233)
* chore: add all-contributors bot setup (#231) ([e9fdf34](https://github.com/BRIKEV/twd/commit/e9fdf34)), closes [#231](https://github.com/BRIKEV/twd/issues/231)
* chore(deps): bump postcss from 8.5.6 to 8.5.12 in /examples/twd-test-app (#229) ([752939a](https://github.com/BRIKEV/twd/commit/752939a)), closes [#229](https://github.com/BRIKEV/twd/issues/229)
* chore(deps-dev): bump @vitest/coverage-v8 from 4.1.4 to 4.1.5 (#228) ([69edc9e](https://github.com/BRIKEV/twd/commit/69edc9e)), closes [#228](https://github.com/BRIKEV/twd/issues/228)
* chore(deps-dev): bump vite from 8.0.8 to 8.0.10 (#227) ([2f51cf2](https://github.com/BRIKEV/twd/commit/2f51cf2)), closes [#227](https://github.com/BRIKEV/twd/issues/227)
* chore(deps-dev): bump vitest from 4.1.4 to 4.1.5 (#226) ([7ca6a1b](https://github.com/BRIKEV/twd/commit/7ca6a1b)), closes [#226](https://github.com/BRIKEV/twd/issues/226)
* chore(deps): bump follow-redirects in /examples/tutorial-example (#224) ([419b2fc](https://github.com/BRIKEV/twd/commit/419b2fc)), closes [#224](https://github.com/BRIKEV/twd/issues/224)


## <small>1.7.2 (2026-04-21)</small>

* fix(mockBridge): forward `responseHeaders` to `__twdCollectMock` so downstream contract validation can apply Content-Type-aware schema selection.
* fix(screenDom): prioritize known app roots (`#root`, `#app`, `app-root`) and skip empty containers when scoping queries; add `rootSelector` option to `initTWD` for non-standard roots (e.g. sandbox environments that inject overlay siblings).


## <small>1.7.1 (2026-04-15)</small>

* feat(waitFor): make generic to return callback value (#214) ([836695c](https://github.com/BRIKEV/twd/commit/836695c14b7563a1e0c83b61f6ccec13145bf69f)), closes [#214](https://github.com/BRIKEV/twd/issues/214)


## <small>1.7.0 (2026-04-15)</small>

* feat: add twd.waitFor() polling utility (#212) ([f596e4d](https://github.com/BRIKEV/twd/commit/f596e4d)), closes [#212](https://github.com/BRIKEV/twd/issues/212)


## <small>1.6.6 (2026-04-13)</small>

* feat: migrate sidebar inline styles to CSS classes (#211) ([180eab7](https://github.com/BRIKEV/twd/commit/180eab7)), closes [#211](https://github.com/BRIKEV/twd/issues/211)
* fix(userEvent): add unfocused tab fallbacks for keyboard(), clear() and blur (#210) ([6260196](https://github.com/BRIKEV/twd/commit/6260196)), closes [#210](https://github.com/BRIKEV/twd/issues/210)
* chore: add release automation agent ([f1091c2](https://github.com/BRIKEV/twd/commit/f1091c2))
* chore(deps-dev): bump @vitest/coverage-v8 from 4.1.2 to 4.1.4 (#207) ([a96f5c1](https://github.com/BRIKEV/twd/commit/a96f5c1)), closes [#207](https://github.com/BRIKEV/twd/issues/207)
* chore(deps-dev): bump jsdom from 29.0.1 to 29.0.2 (#208) ([1766069](https://github.com/BRIKEV/twd/commit/1766069)), closes [#208](https://github.com/BRIKEV/twd/issues/208)
* chore(deps-dev): bump vite from 8.0.7 to 8.0.8 (#206) ([b968da2](https://github.com/BRIKEV/twd/commit/b968da2)), closes [#206](https://github.com/BRIKEV/twd/issues/206)


## <small>1.6.5 (2026-04-12)</small>

* feat: add unfocused tab fallbacks for clear() and keyboard() in userEvent proxy (#205) ([af6eea2](https://github.com/BRIKEV/twd/commit/af6eea2)), closes [#205](https://github.com/BRIKEV/twd/issues/205)
* feat: send testId with __twdCollectMock for contract validation (#203) ([fc0958c](https://github.com/BRIKEV/twd/commit/fc0958c)), closes [#203](https://github.com/BRIKEV/twd/issues/203)
* feat: redesign homepage with custom Vue component (#188) ([d0f45eb](https://github.com/BRIKEV/twd/commit/d0f45eb)), closes [#188](https://github.com/BRIKEV/twd/issues/188)
* feat(docs): update OG/Twitter meta — ecosystem diagram as social image, refresh descriptions and keywords ([5d44af9](https://github.com/BRIKEV/twd/commit/5d44af9))
* docs: add AI Workflow tutorial and restructure docs (#195) ([643d6a0](https://github.com/BRIKEV/twd/commit/643d6a0)), closes [#195](https://github.com/BRIKEV/twd/issues/195)
* docs: add contract testing page, update CI execution and coverage docs ([98dec30](https://github.com/BRIKEV/twd/commit/98dec30))
* chore(deps): bump preact from 10.29.0 to 10.29.1 (#189) ([4178609](https://github.com/BRIKEV/twd/commit/4178609)), closes [#189](https://github.com/BRIKEV/twd/issues/189)
* chore(deps): bump vite (#191) ([bbb54f0](https://github.com/BRIKEV/twd/commit/bbb54f0)), closes [#191](https://github.com/BRIKEV/twd/issues/191)
* chore(deps): bump lodash and @microsoft/api-extractor (#197) ([46071af](https://github.com/BRIKEV/twd/commit/46071af)), closes [#197](https://github.com/BRIKEV/twd/issues/197)
* chore(deps): bump axios from 1.13.5 to 1.15.0 in /examples/twd-test-app (#204) ([fc6a5cb](https://github.com/BRIKEV/twd/commit/fc6a5cb)), closes [#204](https://github.com/BRIKEV/twd/issues/204)
* chore(deps): bump axios in /examples/tutorial-example (#202) ([51689f0](https://github.com/BRIKEV/twd/commit/51689f0)), closes [#202](https://github.com/BRIKEV/twd/issues/202)
* chore(deps-dev): bump basic-ftp in /examples/tutorial-example (#200) ([bf9a42d](https://github.com/BRIKEV/twd/commit/bf9a42d)), closes [#200](https://github.com/BRIKEV/twd/issues/200)
* chore(deps-dev): bump basic-ftp in /examples/twd-test-app (#201) ([2c319bc](https://github.com/BRIKEV/twd/commit/2c319bc)), closes [#201](https://github.com/BRIKEV/twd/issues/201)
* chore(deps-dev): bump basic-ftp in /examples/twd-test-app (#199) ([fe50d29](https://github.com/BRIKEV/twd/commit/fe50d29)), closes [#199](https://github.com/BRIKEV/twd/issues/199)
* chore(deps-dev): bump basic-ftp in /examples/tutorial-example (#198) ([32e6458](https://github.com/BRIKEV/twd/commit/32e6458)), closes [#198](https://github.com/BRIKEV/twd/issues/198)
* chore(deps): bump lodash in /examples/tutorial-example (#196) ([21c7dbe](https://github.com/BRIKEV/twd/commit/21c7dbe)), closes [#196](https://github.com/BRIKEV/twd/issues/196)
* chore(deps-dev): bump vite in /examples/tutorial-example (#194) ([8e36efe](https://github.com/BRIKEV/twd/commit/8e36efe)), closes [#194](https://github.com/BRIKEV/twd/issues/194)
* chore(deps-dev): bump vite from 7.2.2 to 7.3.2 in /examples/twd-test-app (#193) ([445fd07](https://github.com/BRIKEV/twd/commit/445fd07)), closes [#193](https://github.com/BRIKEV/twd/issues/193)
* chore(deps-dev): bump vite in /examples/vue-twd-example (#192) ([49a2b0c](https://github.com/BRIKEV/twd/commit/49a2b0c)), closes [#192](https://github.com/BRIKEV/twd/issues/192)


## <small>1.6.4 (2026-03-31)</small>

* fix: revert TS 6 upgrade that broke type declarations, add CI build checks (#187) ([82f5d20](https://github.com/BRIKEV/twd/commit/82f5d20)), closes [#187](https://github.com/BRIKEV/twd/issues/187)
* fix: regenerate package-lock.json for CI compatibility ([96e4705](https://github.com/BRIKEV/twd/commit/96e4705))


## <small>1.6.3 (2026-03-30)</small>

* feat: add contract validation hook to mockRequest (#186) ([87752b1](https://github.com/BRIKEV/twd/commit/87752b1)), closes [#186](https://github.com/BRIKEV/twd/issues/186)
* fix: CSS issues and patch dependency updates (#184) ([45ad966](https://github.com/BRIKEV/twd/commit/45ad966)), closes [#184](https://github.com/BRIKEV/twd/issues/184)
* chore(deps-dev): bump typescript from 5.9.3 to 6.0.2 (#185) ([c04aade](https://github.com/BRIKEV/twd/commit/c04aade)), closes [#185](https://github.com/BRIKEV/twd/issues/185)
* chore(deps-dev): bump flatted in /examples/tutorial-example (#173) ([461375c](https://github.com/BRIKEV/twd/commit/461375c)), closes [#173](https://github.com/BRIKEV/twd/issues/173)
* chore(deps-dev): bump flatted in /examples/twd-test-app (#172) ([dc1f1af](https://github.com/BRIKEV/twd/commit/dc1f1af)), closes [#172](https://github.com/BRIKEV/twd/issues/172)
* docs: improvements from AI feedback session (#174) ([d8c22b1](https://github.com/BRIKEV/twd/commit/d8c22b1)), closes [#174](https://github.com/BRIKEV/twd/issues/174)
* docs: add --test flag documentation for twd-relay run ([45c5384](https://github.com/BRIKEV/twd/commit/45c5384))
* docs: add missing plugin skills (ci-setup, test-gaps, test-quality, test-flow-gallery) ([ce678e8](https://github.com/BRIKEV/twd/commit/ce678e8))


## <small>1.6.2 (2026-03-16)</small>

* fix: update dependencies and errors (#171) ([b98f0ac](https://github.com/BRIKEV/twd/commit/b98f0ac)), closes [#171](https://github.com/BRIKEV/twd/issues/171)
* fix: search input Preact compat + improve CONTRIBUTING.md (#170) ([3fad4d4](https://github.com/BRIKEV/twd/commit/3fad4d4)), closes [#170](https://github.com/BRIKEV/twd/issues/170)
* chore: update dependencies ([95e0198](https://github.com/BRIKEV/twd/commit/95e0198))
* chore(deps): bump preact from 10.28.4 to 10.29.0 (#168) ([33c347b](https://github.com/BRIKEV/twd/commit/33c347b)), closes [#168](https://github.com/BRIKEV/twd/issues/168)
* chore(deps-dev): bump @vitest/coverage-v8 from 4.0.18 to 4.1.0 (#169) ([ae73933](https://github.com/BRIKEV/twd/commit/ae73933)), closes [#169](https://github.com/BRIKEV/twd/issues/169)
* chore(deps-dev): bump jsdom from 28.1.0 to 29.0.0 (#167) ([14112f3](https://github.com/BRIKEV/twd/commit/14112f3)), closes [#167](https://github.com/BRIKEV/twd/issues/167)
* docs: add retryCount option to twd.config.json documentation ([84573f1](https://github.com/BRIKEV/twd/commit/84573f1))


## <small>1.6.1 (2026-03-15)</small>

* feat: improve CI test stability with retries and timeout (#164) ([03aa5ee](https://github.com/BRIKEV/twd/commit/03aa5ee)), closes [#164](https://github.com/BRIKEV/twd/issues/164)
* fix: improve theme search (#163) ([3e9b420](https://github.com/BRIKEV/twd/commit/3e9b420)), closes [#163](https://github.com/BRIKEV/twd/issues/163)
* perf: memoize sidebar tree building and deduplicate from TestList (#161) ([b79c375](https://github.com/BRIKEV/twd/commit/b79c375)), closes [#161](https://github.com/BRIKEV/twd/issues/161)
* feat: add optional search/filter to sidebar (#160) ([b4a78c7](https://github.com/BRIKEV/twd/commit/b4a78c7)), closes [#160](https://github.com/BRIKEV/twd/issues/160)
* chore(deps): bump undici from 7.22.0 to 7.24.1 (#162) ([41279f0](https://github.com/BRIKEV/twd/commit/41279f0)), closes [#162](https://github.com/BRIKEV/twd/issues/162)
* docs: add sitemap, robots.txt, and per-page SEO meta descriptions ([0c8e7eb](https://github.com/BRIKEV/twd/commit/0c8e7eb))
* docs: add llms.txt for LLM-friendly project documentation ([1f2e053](https://github.com/BRIKEV/twd/commit/1f2e053))


## 1.6.0 (2026-03-06)

* feat: improve waitForRequest timeout error with detailed rule info (#159) ([5a2db79](https://github.com/BRIKEV/twd/commit/5a2db79))
* feat: add viewport command with CSS @media query support (#150) ([285a404](https://github.com/BRIKEV/twd/commit/285a404))
* feat: add agent skills for AI adoption and separate AI docs section ([4f8a44f](https://github.com/BRIKEV/twd/commit/4f8a44f))
* fix: vulnerabilities ([02fbea1](https://github.com/BRIKEV/twd/commit/02fbea1))
* docs: remove standard setup option, keep bundled as the only approach ([af8fd55](https://github.com/BRIKEV/twd/commit/af8fd55))
* docs: add state management & test isolation guidance for visit command ([762062d](https://github.com/BRIKEV/twd/commit/762062d))
* docs: add dedicated Claude Code Plugin page and restructure AI sidebar ([a283923](https://github.com/BRIKEV/twd/commit/a283923))


## <small>1.5.2 (2026-02-11)</small>

* fix: remove hardcoded version from CLI service worker registration ([698923a](https://github.com/BRIKEV/twd/commit/698923a))
* feat: display TWD version in sidebar UI


## <small>1.5.1 (2026-02-10)</small>

* boundary-aware URL matching in mockRequest to prevent overlapping matches (#144) ([392a58a](https://github.com/BRIKEV/twd/commit/392a58a)), closes [#144](https://github.com/BRIKEV/twd/issues/144)
* docs: update remote testing docs ([ee54a5e](https://github.com/BRIKEV/twd/commit/ee54a5e))


## 1.5.0 (2026-02-09)

* Feat/add communication ai tools (#143) ([89e9363](https://github.com/BRIKEV/twd/commit/89e9363)), closes [#143](https://github.com/BRIKEV/twd/issues/143)
* Feat/mock service worker delay count (#142) ([fd5db36](https://github.com/BRIKEV/twd/commit/fd5db36)), closes [#142](https://github.com/BRIKEV/twd/issues/142)
* feat: add clear mocks button (#141) ([ec645c2](https://github.com/BRIKEV/twd/commit/ec645c2)), closes [#141](https://github.com/BRIKEV/twd/issues/141)
* docs: improve agent and prompt guidelines ([182cea7](https://github.com/BRIKEV/twd/commit/182cea7))


## <small>1.4.3 (2026-02-04)</small>

* Fix/service worker issues (#138) ([1ab3f95](https://github.com/BRIKEV/twd/commit/1ab3f95)), closes [#138](https://github.com/BRIKEV/twd/issues/138)


## <small>1.4.2 (2026-01-29)</small>

* Fix/improve execution (#136) ([7503805](https://github.com/BRIKEV/twd/commit/7503805)), closes [#136](https://github.com/BRIKEV/twd/issues/136)
* Fix/performance (#137) ([8843ca4](https://github.com/BRIKEV/twd/commit/8843ca4)), closes [#137](https://github.com/BRIKEV/twd/issues/137)
* docs: add coverage documentation and link in CI execution ([970f9d5](https://github.com/BRIKEV/twd/commit/970f9d5))
* chore(deps-dev): bump lodash from 4.17.21 to 4.17.23 (#132) ([ad5e056](https://github.com/BRIKEV/twd/commit/ad5e056)), closes [#132](https://github.com/BRIKEV/twd/issues/132)
* chore(deps): bump devalue from 5.5.0 to 5.6.2 in /examples/astro-example (#129) ([8e9dbb5](https://github.com/BRIKEV/twd/commit/8e9dbb5)), closes [#129](https://github.com/BRIKEV/twd/issues/129)
* chore(deps): bump diff and astro in /examples/astro-example (#131) ([4895ef8](https://github.com/BRIKEV/twd/commit/4895ef8)), closes [#131](https://github.com/BRIKEV/twd/issues/131)
* chore(deps): bump h3 from 1.15.4 to 1.15.5 in /examples/astro-example (#130) ([5e39564](https://github.com/BRIKEV/twd/commit/5e39564)), closes [#130](https://github.com/BRIKEV/twd/issues/130)
* chore(deps): bump lodash in /examples/tutorial-example (#133) ([5f5addd](https://github.com/BRIKEV/twd/commit/5f5addd)), closes [#133](https://github.com/BRIKEV/twd/issues/133)



## <small>1.4.1 (2026-01-13)</small>

* Fix/error messages format (#128) ([9527af9](https://github.com/BRIKEV/twd/commit/9527af9)), closes [#128](https://github.com/BRIKEV/twd/issues/128)

## 1.4.0 (2026-01-09)

* chore: update dependencies ([628d4fb](https://github.com/BRIKEV/twd/commit/628d4fb))
* Feat/improve sidebar ux (#126) ([e36f435](https://github.com/BRIKEV/twd/commit/e36f435)), closes [#126](https://github.com/BRIKEV/twd/issues/126)
* docs: add new domain to vitepress docs ([aad1d35](https://github.com/BRIKEV/twd/commit/aad1d35))
* fix: error with broken links in the mcp docs ([a7b98b9](https://github.com/BRIKEV/twd/commit/a7b98b9))
* docs: add twd-mcp guide ([6a866ec](https://github.com/BRIKEV/twd/commit/6a866ec))


## <small>1.3.4 (2025-12-29)</small>

* docs: add ai agent document ([b2b86ea](https://github.com/BRIKEV/twd/commit/b2b86ea))
* docs: add better info for react router framework mode apps ([4123037](https://github.com/BRIKEV/twd/commit/4123037))
* docs: add testing guide for shadcn components in React applications ([792dcc2](https://github.com/BRIKEV/twd/commit/792dcc2))
* docs: add tutorial docs about react testing library ([92dce2d](https://github.com/BRIKEV/twd/commit/92dce2d))
* docs: enhance documentation for React Router and Next.js integration with TWD ([0d30644](https://github.com/BRIKEV/twd/commit/0d30644))
* docs: improve documentation about framework integration ([66eeb9a](https://github.com/BRIKEV/twd/commit/66eeb9a))
* fix: add better screendom selector (#119) ([9b66ff8](https://github.com/BRIKEV/twd/commit/9b66ff8)), closes [#119](https://github.com/BRIKEV/twd/issues/119)


## <small>1.3.3 (2025-12-16)</small>

* Fix/error hmr (#117) ([67fbef6](https://github.com/BRIKEV/twd/commit/67fbef6)), closes [#117](https://github.com/BRIKEV/twd/issues/117)
* Fix/screendom modals example (#115) ([d080ba1](https://github.com/BRIKEV/twd/commit/d080ba1)), closes [#115](https://github.com/BRIKEV/twd/issues/115)



## <small>1.3.2 (2025-12-13)</small>

* feat: add bundle options to use or not service worker and path option (#113) ([927e7c8](https://github.com/BRIKEV/twd/commit/927e7c8)), closes [#113](https://github.com/BRIKEV/twd/issues/113)

## <small>1.3.1 (2025-12-09)</small>

* feat: add preact for bundle version (#112) ([d1a19c2](https://github.com/BRIKEV/twd/commit/d1a19c2)), closes [#112](https://github.com/BRIKEV/twd/issues/112)
* Feat/frameworks integration (#109) ([f6550f3](https://github.com/BRIKEV/twd/commit/f6550f3)), closes [#109](https://github.com/BRIKEV/twd/issues/109)
* Fix/bundle improvements (#111) ([8b4947c](https://github.com/BRIKEV/twd/commit/8b4947c)), closes [#111](https://github.com/BRIKEV/twd/issues/111)


## 1.3.0 (2025-12-08)

* docs: improve documentation about framework integration ([66eeb9a](https://github.com/BRIKEV/twd/commit/66eeb9a))
* Feat/frameworks integration (#109) ([f6550f3](https://github.com/BRIKEV/twd/commit/f6550f3)), closes [#109](https://github.com/BRIKEV/twd/issues/109)


## <small>1.2.3 (2025-12-03)</small>

* Feat/add retry wait request (#108) ([b36861e](https://github.com/BRIKEV/twd/commit/b36861e)), closes [#108](https://github.com/BRIKEV/twd/issues/108)
* Feat/url retry command (#106) ([54564e0](https://github.com/BRIKEV/twd/commit/54564e0)), closes [#106](https://github.com/BRIKEV/twd/issues/106)
* chore(deps): bump mdast-util-to-hast in /examples/astro-example (#104) ([e0e3b73](https://github.com/BRIKEV/twd/commit/e0e3b73)), closes [#104](https://github.com/BRIKEV/twd/issues/104)


## <small>1.2.2 (2025-11-28)</small>

* Fix/add path initmocking (#103) ([2ef73c1](https://github.com/BRIKEV/twd/commit/2ef73c1)), closes [#103](https://github.com/BRIKEV/twd/issues/103)

## <small>1.2.1 (2025-11-26)</small>

* feat: add new bundle for mocking component (#102) ([9f0fd7a](https://github.com/BRIKEV/twd/commit/9f0fd7a)), closes [#102](https://github.com/BRIKEV/twd/issues/102)

## 1.2.0 (2025-11-23)

* docs: change selector importance to testing library ones ([31d9580](https://github.com/BRIKEV/twd/commit/31d9580))
* Feat/describe improvements (#99) ([fb8d635](https://github.com/BRIKEV/twd/commit/fb8d635)), closes [#99](https://github.com/BRIKEV/twd/issues/99)
* Feat/exists command (#100) ([94a893b](https://github.com/BRIKEV/twd/commit/94a893b)), closes [#100](https://github.com/BRIKEV/twd/issues/100)
* Feat/mock component (#94) ([112a4f3](https://github.com/BRIKEV/twd/commit/112a4f3)), closes [#94](https://github.com/BRIKEV/twd/issues/94)

## <small>1.1.2 (2025-11-15)</small>

* fix: error total tests using describe ([c209d29](https://github.com/BRIKEV/twd/commit/c209d29))

## <small>1.1.1 (2025-11-14)</small>

* Fix/select testing library (#89) ([7b2ed30](https://github.com/BRIKEV/twd/commit/7b2ed30)), closes [#89](https://github.com/BRIKEV/twd/issues/89)

## 1.1.0 (2025-11-14)

* Feat/pre release improvements (#87) ([266362e](https://github.com/BRIKEV/twd/commit/266362e)), closes [#87](https://github.com/BRIKEV/twd/issues/87)
* Feat/selector rta (#85) ([00f59ef](https://github.com/BRIKEV/twd/commit/00f59ef)), closes [#85](https://github.com/BRIKEV/twd/issues/85)

## <small>1.0.2 (2025-11-12)</small>

* Fix/types coverage v1 (#82) ([83bebd1](https://github.com/BRIKEV/twd/commit/83bebd1)), closes [#82](https://github.com/BRIKEV/twd/issues/82)


## <small>1.0.1 (2025-11-11)</small>

* fix: error chai types ([524d298](https://github.com/BRIKEV/twd/commit/524d298))


## 1.0.0 (2025-11-10)

* chore(deps-dev): bump vite from 7.1.4 to 7.2.2 in /examples/twd-test-app (#78) ([87a50af](https://github.com/BRIKEV/twd/commit/87a50af)), closes [#78](https://github.com/BRIKEV/twd/issues/78)
* Docs/improve framework docs (#79) ([2b01606](https://github.com/BRIKEV/twd/commit/2b01606)), closes [#79](https://github.com/BRIKEV/twd/issues/79)
* Feat/add better tutorials (#77) ([b790749](https://github.com/BRIKEV/twd/commit/b790749)), closes [#77](https://github.com/BRIKEV/twd/issues/77)
* docs: improve docs by adding logo ([9e7225f](https://github.com/BRIKEV/twd/commit/9e7225f))
* docs: update favicon and web app manifest files ([ce189c9](https://github.com/BRIKEV/twd/commit/ce189c9))


## 0.8.0 (2025-11-01)

* Docs/ci example (#71) ([17983ab](https://github.com/BRIKEV/twd/commit/17983ab)), closes [#71](https://github.com/BRIKEV/twd/issues/71)
* Fix/service worker installation (#76) ([b374c41](https://github.com/BRIKEV/twd/commit/b374c41)), closes [#76](https://github.com/BRIKEV/twd/issues/76)
* Fix/url mocking (#75) ([268bd4b](https://github.com/BRIKEV/twd/commit/268bd4b)), closes [#75](https://github.com/BRIKEV/twd/issues/75)

## 0.7.1 (2025-10-28)

* fix: error exporting bundle files

## 0.7.0 (2025-10-26)

* Feat/add window to handle ci tests (#70) ([81c808e](https://github.com/BRIKEV/twd/commit/81c808e)), closes [#70](https://github.com/BRIKEV/twd/issues/70)
* Feat/improve runner (#67) ([72ca85e](https://github.com/BRIKEV/twd/commit/72ca85e)), closes [#67](https://github.com/BRIKEV/twd/issues/67)
* Feat/visit command improvements (#69) ([c669452](https://github.com/BRIKEV/twd/commit/c669452)), closes [#69](https://github.com/BRIKEV/twd/issues/69)
* feat: add support to other types (#66) ([fef815f](https://github.com/BRIKEV/twd/commit/fef815f)), closes [#66](https://github.com/BRIKEV/twd/issues/66)
* fix: error when regex is invalid (#65) ([dba0cdf](https://github.com/BRIKEV/twd/commit/dba0cdf)), closes [#65](https://github.com/BRIKEV/twd/issues/65)
* fix: error with http no content responses (#60) ([dca1005](https://github.com/BRIKEV/twd/commit/dca1005)), closes [#60](https://github.com/BRIKEV/twd/issues/60)


## 0.6.0 (2025-10-16)

* Feat/improve design (#59) ([e788575](https://github.com/BRIKEV/twd/commit/e788575)), closes [#59](https://github.com/BRIKEV/twd/issues/59)
* fix: error with http no content responses (#60) ([dca1005](https://github.com/BRIKEV/twd/commit/dca1005)), closes [#60](https://github.com/BRIKEV/twd/issues/60)
* Add Vite plugin to remove mock service worker from production builds (#61) ([0eeb03f](https://github.com/BRIKEV/twd/commit/0eeb03f)), closes [#61](https://github.com/BRIKEV/twd/issues/61)

## 0.5.2 (2025-10-12)

* Feat/improve mocking requests format (#55) ([36aec97](https://github.com/BRIKEV/twd/commit/36aec97)), closes [#55](https://github.com/BRIKEV/twd/issues/55)

## 0.5.1 (2025-10-12)

* Fix/error installing library (#53) ([879951c](https://github.com/BRIKEV/twd/commit/879951c)), closes [#53](https://github.com/BRIKEV/twd/issues/53)

## 0.5.0 (2025-10-11)

* Docs/improve documentation (#44) ([401a5f9](https://github.com/BRIKEV/twd/commit/401a5f9)), closes [#44](https://github.com/BRIKEV/twd/issues/44)
* Feat/improve loading bundle tests (#51) ([48e7736](https://github.com/BRIKEV/twd/commit/48e7736)), closes [#51](https://github.com/BRIKEV/twd/issues/51)
* Feat/improve UI (#49) ([ad793a6](https://github.com/BRIKEV/twd/commit/ad793a6)), closes [#49](https://github.com/BRIKEV/twd/issues/49)



## 0.4.0 (2025-10-07)

* feat: add get all methods (#43) ([cb2593e](github.com/BRIKEV/twd/commits/cb2593e)), closes [#43](github.com/BRIKEV/twd/issues/43)
* feat: implement eventsMessage function and update userEvent logging (#42) ([1d38a28](github.com/BRIKEV/twd/commits/1d38a28)), closes [#42](github.com/BRIKEV/twd/issues/42)
* feat: improve visit command (#37) ([c326810](github.com/BRIKEV/twd/commits/c326810)), closes [#37](github.com/BRIKEV/twd/issues/37)
* Feat/wait for requests (#41) ([4a7319b](github.com/BRIKEV/twd/commits/4a7319b)), closes [#41](github.com/BRIKEV/twd/issues/41)
* fix: improve wait command (#40) ([6912369](github.com/BRIKEV/twd/commits/6912369)), closes [#40](github.com/BRIKEV/twd/issues/40)
* fix: remove truncate chai expects (#39) ([c3404d7](github.com/BRIKEV/twd/commits/c3404d7)), closes [#39](github.com/BRIKEV/twd/issues/39)
* fix: url command assertion message (#38) ([c40e795](github.com/BRIKEV/twd/commits/c40e795)), closes [#38](github.com/BRIKEV/twd/issues/38)

## 0.3.1 (2025-10-01)

* docs: add CODE_OF_CONDUCT and CONTRIBUTING guidelines (#28) ([833e2c4](github.com/BRIKEV/twd/commits/833e2c4)), closes [#28](github.com/BRIKEV/twd/issues/28)
* fix: error with intercept routes (#26) ([19ee847](github.com/BRIKEV/twd/commits/19ee847)), closes [#26](github.com/BRIKEV/twd/issues/26)

## 0.3.0 (2025-09-28)

* Feat/add better UI (#23) ([cc63a67](github.com/BRIKEV/twd/commits/cc63a67)), closes [#23](github.com/BRIKEV/twd/issues/23)
* Fix/mock bridge (#22) ([87eb23a](github.com/BRIKEV/twd/commits/87eb23a)), closes [#22](github.com/BRIKEV/twd/issues/22)
* Feat/add UI tests (#20) ([491df53](github.com/BRIKEV/twd/commits/491df53)), closes [#20](github.com/BRIKEV/twd/issues/20)

## 0.2.0 (2025-09-18)

* Feat/add cli command (#19) ([b70110f](github.com/BRIKEV/twd/commits/b70110f)), closes [#19](github.com/BRIKEV/twd/issues/19)
* Feat/add UI tests (#20) ([491df53](github.com/BRIKEV/twd/commits/491df53)), closes [#20](github.com/BRIKEV/twd/issues/20)
* Feat/improve networkintercept (#17) ([b39b723](github.com/BRIKEV/twd/commits/b39b723)), closes [#17](github.com/BRIKEV/twd/issues/17)
* Feat/url command (#15) ([7542950](github.com/BRIKEV/twd/commits/7542950)), closes [#15](github.com/BRIKEV/twd/issues/15)


## 0.1.2 (2025-09-11)

* chore: update version ([e8599da](https://github.com/BRIKEV/twd/commit/e8599da))
* Feat/improve assertion messages (#14) ([a2a36a2](https://github.com/BRIKEV/twd/commit/a2a36a2)), closes [#14](https://github.com/BRIKEV/twd/issues/14)
* Feat/url command (#15) ([7542950](https://github.com/BRIKEV/twd/commit/7542950)), closes [#15](https://github.com/BRIKEV/twd/issues/15)

## 0.1.1 (2025-09-07)

* fix: missing ts types ([28276ab](https://github.com/BRIKEV/twd/commit/28276ab))
* fix: add new packge name ([178de35](https://github.com/BRIKEV/twd/commit/178de35))
* chore: add script for generating conventional changelog ([80b9e6d](https://github.com/BRIKEV/twd/commit/80b9e6d))

## 0.1.0 (2025-09-07)

* Docs/add examples (#13) ([d9e372b](https://github.com/BRIKEV/twd/commit/d9e372b)), closes [#13](https://github.com/BRIKEV/twd/issues/13)
* Feat/add vitest unit tests (#12) ([56a5324](https://github.com/BRIKEV/twd/commit/56a5324)), closes [#12](https://github.com/BRIKEV/twd/issues/12)
* Initial commit ([2fdf78b](https://github.com/BRIKEV/twd/commit/2fdf78b))
* ci: add GitHub Actions workflow for npm package publishing ([c740764](https://github.com/BRIKEV/twd/commit/c740764))
* feat: add basic example with poc methods ([6268a4f](https://github.com/BRIKEV/twd/commit/6268a4f))
* feat: add basic setup and poc files ([31ed776](https://github.com/BRIKEV/twd/commit/31ed776))
* feat: add better describe grouping ([f5244c3](https://github.com/BRIKEV/twd/commit/f5244c3))
* feat: add first version with intelisense ([51efd5a](https://github.com/BRIKEV/twd/commit/51efd5a))
* feat: add XHR mocks ([a49cfa1](https://github.com/BRIKEV/twd/commit/a49cfa1))
* feat: get body request from fetch call ([a2ccc44](https://github.com/BRIKEV/twd/commit/a2ccc44))
* feat: improve IntelliSense ([6330ff2](https://github.com/BRIKEV/twd/commit/6330ff2))
* feat: improve jsdoc for new network options ([6de3d2e](https://github.com/BRIKEV/twd/commit/6de3d2e))
* feat: improve type command ([597d023](https://github.com/BRIKEV/twd/commit/597d023))
