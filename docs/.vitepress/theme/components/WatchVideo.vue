<script setup>
import { useData } from 'vitepress'

// The player of a watch page (docs/videos/*.md). It is a plain <video> in the
// server HTML, so search engines find it without running or clicking anything.
// The same frontmatter feeds the VideoObject and the video sitemap, see ../../video.ts
const { frontmatter } = useData()
</script>

<template>
  <video
    class="watch-video"
    controls
    playsinline
    preload="metadata"
    width="1280"
    height="720"
    :src="frontmatter.video.src"
    :poster="frontmatter.video.poster"
    :aria-label="frontmatter.title"
  ></video>
</template>

<style scoped>
.watch-video {
  display: block;
  width: 100%;
  height: auto;
  margin: 24px 0;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  border: 1px solid var(--vp-c-border);
}
</style>
