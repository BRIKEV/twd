<script setup>
import { ref } from 'vue'

// Real tests of BRIKEV/twd-backoffice-example, recorded from the sidebar at
// full speed. Each image is the last frame of its clip. Times are what
// `twd-cli run` reports on a laptop.
const stories = [
  { id: 'order-created', suite: 'Order form', test: 'should create a draft with every line and open it', time: '0.60 s', alt: 'The page of the new order ORD-1033, with its two lines and the total' },
  { id: 'order-not-found', suite: 'Order detail', test: 'should say the order does not exist when the server answers 404', time: '0.13 s', alt: 'The order page saying Order not found' },
  { id: 'order-error', suite: 'Order detail', test: 'should show an error for any other failure', time: '0.15 s', alt: 'The order page saying Could not load the order, with a Retry button' },
  { id: 'no-orders', suite: 'Orders list', test: 'should say there are no orders yet when the list is empty', time: '0.13 s', alt: 'The orders list with the message No orders yet' },
  { id: 'no-access', suite: 'Roles', test: 'should not open a page outside the areas of the role', time: '0.12 s', alt: 'A Support user sees You don\'t have access to this page' },
]
const active = ref(stories[0])
// The still under the video. It changes when the clip ends, so the previous
// story stays on screen while the next clip loads.
const still = ref(stories[0])
const playing = ref(false)
const videoEl = ref(null)

// Nothing is downloaded until the first click: the video has no src before it.
function run(story) {
  active.value = story
  playing.value = false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    still.value = story
    return
  }
  const video = videoEl.value
  video.src = `/videos/stories/${story.id}.mp4`
  video.play().catch(() => {
    // A newer click also rejects this play(); that one sets its own still.
    if (active.value === story) still.value = story
  })
}

function onEnded() {
  still.value = active.value
}
</script>

<template>
  <div class="stories">
    <ul class="stories-list">
      <li v-for="story in stories" :key="story.id">
        <button
          type="button"
          class="story"
          :class="{ 'is-active': active.id === story.id }"
          :aria-pressed="active.id === story.id"
          :data-umami-event="`home_story_${story.id}`"
          @click="run(story)"
        >
          <span class="story-play" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11l9-5.5-9-5.5z"/></svg>
          </span>
          <span class="story-suite">{{ story.suite }}</span>
          <span class="story-time">{{ story.time }}</span>
          <span class="story-test">{{ story.test }}</span>
        </button>
      </li>
    </ul>
    <div class="stories-view">
      <img :src="`/images/stories/${still.id}.jpg`" :alt="active.alt" width="1280" height="720" loading="lazy" />
      <video
        ref="videoEl"
        :class="{ 'is-playing': playing }"
        aria-hidden="true"
        width="1280"
        height="720"
        preload="none"
        muted
        playsinline
        @playing="playing = true"
        @ended="onEnded"
      ></video>
    </div>
  </div>
</template>

<style scoped>
.stories {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.1fr);
  gap: 24px;
  align-items: start;
  margin-top: 40px;
}

.stories-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.story {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 4px 12px;
  width: 100%;
  padding: 11px 14px;
  text-align: left;
  border: 1px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s;
}

.story:hover {
  background: var(--vp-c-bg-soft);
}

.story:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.story.is-active {
  background: var(--vp-c-bg-soft);
  border-color: var(--vp-c-brand-1);
}

.story-play {
  grid-row: 1 / span 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-top: 2px;
  border: 1px solid var(--vp-c-border);
  border-radius: 7px;
  color: var(--vp-c-text-2);
}

.story:hover .story-play,
.story.is-active .story-play {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.story-suite,
.story-time {
  font-size: 0.8125rem;
  color: var(--vp-c-text-2);
}

.story-time {
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-brand-1);
}

.story-test {
  grid-column: 2 / -1;
  font-size: 0.9375rem;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

.stories-view {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
}

.stories-view img,
.stories-view video {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

.stories-view video {
  visibility: hidden;
}

.stories-view video.is-playing {
  visibility: visible;
}

@media (max-width: 900px) {
  .stories {
    grid-template-columns: minmax(0, 1fr);
  }

  /* Above the list, so a tap on a phone does not play out of sight. */
  .stories-view {
    order: -1;
  }
}
</style>
