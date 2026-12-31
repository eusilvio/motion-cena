<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";
import { exampleVideos, examplesNote } from "../lib/examples";

const { lang } = useData();
const pt = computed(() => lang.value.startsWith("pt"));
const videos = computed(() => exampleVideos(pt.value));
</script>

<template>
  <div class="examples">
    <figure v-for="v in videos" :key="v.src">
      <video :src="v.src" :poster="v.poster" :aria-label="v.title" controls preload="none" playsinline width="720" height="1280" />
      <figcaption>
        <strong>{{ v.title }}</strong>
        <span class="meta">{{ v.meta }}</span>
        <span>{{ v.idea }}</span>
      </figcaption>
    </figure>
  </div>
  <p class="examples-note">{{ examplesNote(pt) }}</p>
</template>

<style scoped>
.examples {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 320px));
  gap: 32px clamp(16px, 4vw, 48px);
  margin: 24px 0 0;
}
.examples figure {
  margin: 0;
}
.examples video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 9 / 16;
  border-radius: 18px;
  background: var(--vp-c-bg-soft);
}
.examples figcaption {
  display: grid;
  gap: 4px;
  margin-top: 14px;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.examples strong {
  color: var(--vp-c-text-1);
}
.meta,
.examples-note {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
.examples + .examples-note {
  margin-top: 20px;
}
</style>
