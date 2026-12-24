<script setup lang="ts">
import { data as contributors } from '../contributors.data'
</script>

<template>
  <ul class="contributors">
    <li v-for="{ login, name, avatar, work } in contributors" :key="login">
      <a :href="`https://github.com/${login}`" target="_blank" rel="noreferrer">
        <img :src="avatar" alt="" width="40" height="40" loading="lazy" />
        <span>
          <strong>{{ name }}</strong>
          <small>{{ work }}</small>
        </span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.contributors {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
  padding: 0;
  list-style: none;
}

.contributors li {
  margin: 0;
}

.contributors a {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.contributors a:hover {
  background: var(--vp-c-default-soft);
}

.contributors a::after {
  display: none;
}

.contributors img {
  flex-shrink: 0;
  border-radius: 50%;
}

.contributors span {
  display: flex;
  flex-direction: column;
  line-height: 1.4;
}

.contributors small {
  color: var(--vp-c-text-2);
}
</style>
