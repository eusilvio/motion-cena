<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";
// only the posters load with the page; each MP4 downloads when the visitor presses play
import googleUrl from "../../../../creatives/exemplos/google-produtos.mp4?url";
import anthropicUrl from "../../../../creatives/exemplos/anthropic-mesma-forma.mp4?url";
import googlePoster from "../../../exemplos/google-produtos.jpg";
import anthropicPoster from "../../../exemplos/anthropic-mesma-forma.jpg";

const { lang } = useData();
const pt = computed(() => lang.value.startsWith("pt"));
const videos = computed(() => [
  {
    src: googleUrl,
    poster: googlePoster,
    title: pt.value ? "Google, o pontinho azul" : "Google, the little blue dot",
    meta: pt.value ? "20 s, vertical" : "20 s, vertical, in Portuguese",
    idea: pt.value
      ? "O ponto azul do Maps é você. Ele vira cursor, pino, borracha e lacre de envelope, sem corte."
      : "The blue dot in Maps is you. It becomes a cursor, a pin, an eraser and an envelope seal, with no cuts.",
  },
  {
    src: anthropicUrl,
    poster: anthropicPoster,
    title: pt.value ? "Anthropic, a mesma forma" : "Anthropic, the same shape",
    meta: pt.value ? "30 s, vertical" : "30 s, vertical, in Portuguese",
    idea: pt.value
      ? "Uma linha só atravessa folha, rio, neurônio e cidade. Ela quebra, e mãos de um desenho antigo a realinham."
      : "A single line runs through a leaf, a river, a neuron and a city. It breaks, and hands from an old drawing realign it.",
  },
]);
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
  <p class="examples-note">
    {{
      pt
        ? "Projetos conceituais, não oficiais: sem vínculo com o Google ou a Anthropic. As marcas são dos seus donos."
        : "Unofficial concept projects, not affiliated with Google or Anthropic. Trademarks belong to their owners."
    }}
  </p>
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
  border-radius: 10px;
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
