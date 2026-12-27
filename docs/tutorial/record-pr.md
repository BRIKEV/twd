---
title: "Lesson 8: Review a Pull Request With Video"
description: Record the TWD tests that a pull request adds and post the videos as a comment when you add a label
---

# Lesson 8: Review a pull request with video

At the end of this lesson, adding a label to a pull request records the tests that it adds, and a comment links to the videos.

This is a test of the [sample pull request](https://github.com/BRIKEV/twd-tutorial/pull/1), recorded more slowly than normal:

<div>
  <video
    src="/videos/tutorial-clear-filters.mp4"
    poster="/images/tutorial/clear-filters-poster.jpg"
    controls
    muted
    playsinline
    preload="metadata"
    style="width: 100%; border: 1px solid var(--vp-c-divider); border-radius: 8px;"
    aria-label="The orders list shows one order after a search. The test clicks Clear filters, and the list shows all the orders again with an empty search box."
  ></video>
</div>

**Start from:** `08-record-pr`, with the fork from [lesson 7](./ci-integration)

```bash
git switch -c record-start 08-record-pr
git push fork record-start
git switch -c clear-filters
npm install
```

## 1. Record on your computer

Recording needs [ffmpeg 8](/recording#prerequisite-ffmpeg). If you do not want to install it, go to step 2, because the GitHub action brings its own.

```bash
npx twd-cli run --record --test "creates an order"
```

The video is in `.twd/report/recordings/`. A recorded run goes slower on purpose, with a pause after each step. Change it with `--record-pace 500`.

## 2. Write the workflow

```yaml
# .github/workflows/record.yml
name: Record the tests of a pull request

# Add the `record` label to a pull request to get a video of each test it adds.
on:
  pull_request:
    types: [labeled]

concurrency:
  group: record-pr-${{ github.event.pull_request.number }}
  cancel-in-progress: true

jobs:
  record:
    if: github.event.label.name == 'record'
    runs-on: ubuntu-latest
    timeout-minutes: 15
    permissions:
      contents: read
      pull-requests: write # to comment the link and remove the label
    env:
      GH_TOKEN: ${{ github.token }}
      PR_NUMBER: ${{ github.event.pull_request.number }}

    steps:
      # The branch itself with its history, to know which tests it added.
      - uses: actions/checkout@v5
        with:
          ref: ${{ github.event.pull_request.head.sha }}
          fetch-depth: 0

      - uses: actions/setup-node@v5
        with:
          node-version: 24
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Record the tests this branch added
        id: record
        uses: BRIKEV/twd-cli/.github/actions/record@v1.16.0
        with:
          changed-since: ${{ github.event.pull_request.base.sha }}
          artifact-name: twd-recording-pr-${{ github.event.pull_request.number }}

      # A pull request from a fork cannot comment, so this never fails the job.
      - name: Comment the link
        if: always()
        continue-on-error: true
        env:
          CLIPS: ${{ steps.record.outputs.clip-count }}
          VIDEO_URL: ${{ steps.record.outputs.artifact-url }}
        run: |
          if [ "${CLIPS:-0}" = "0" ]; then
            gh pr comment "$PR_NUMBER" --body "Nothing to record: this branch added no TWD tests."
          else
            gh pr comment "$PR_NUMBER" --body "Recorded ${CLIPS} clip(s), one per test this branch added. [Download them](${VIDEO_URL}) and unzip."
          fi

      # So that adding the label again records again.
      - name: Remove the label
        if: always()
        continue-on-error: true
        run: gh pr edit "$PR_NUMBER" --remove-label record
```

It is a separate workflow from the tests, and nothing depends on it. A video is a help for the reviewer, so a problem with a recording should never block a pull request.

## 3. Add a feature with its test

The pull request needs something to record. Add a link that clears the filters, after the **Search** button:

```tsx
// src/orders/orders-page.tsx
        <button type="submit">Search</button>
        {query && <Link to="/orders">Clear filters</Link>}
```

And its test:

```ts
// src/twd-tests/orders-list.twd.test.ts
  it('clears the filters', async () => {
    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders?q=grace',
      response: [graceOrder],
    })
    await twd.visit('/orders?q=grace')
    await screenDom.findByRole('row', { name: /Grace Hopper/ })

    await mockOrders([adaOrder, graceOrder])
    await userEvent.click(await screenDom.findByRole('link', { name: 'Clear filters' }))

    twd.should(await screenDom.findByRole('row', { name: /Ada Lovelace/ }), 'be.visible')
    twd.should(await screenDom.findByLabelText('Search orders'), 'have.value', '')
    expect(screenDom.queryByRole('link', { name: 'Clear filters' })).to.equal(null)
  })
```

## 4. Add the label

1. Create a label called `record` in your fork, in **Issues > Labels**. If the fork has no Issues tab, turn it on in **Settings**.
2. Commit, push `clear-filters`, and open the pull request inside your fork, to `record-start`.
3. Add the `record` label.

In about a minute there is a [comment like this one](https://github.com/BRIKEV/twd-tutorial/pull/1), with a link to download the videos. There is one for each test that the branch added, not for the whole suite. GitHub keeps them for 14 days, and adding the label again makes new ones.

## Common mistakes

- **"Nothing to record".** The branch added no tests, or `fetch-depth: 0` is missing, so the action cannot compare the branches.
- **The label does nothing.** The name has to be exactly `record`, and the workflow has to be in the branch of the pull request.

## Next

[Lesson 9](./module-mocking) tests the account page, which depends on an external login.

Reference: [Recording Runs](/recording).
