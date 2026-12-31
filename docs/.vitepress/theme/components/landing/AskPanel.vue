<script setup lang="ts">
import { computed, ref } from "vue";
import type { LandingCopy } from "./i18n";

const props = defineProps<{ a: LandingCopy["ask"]; uid: string }>();
const sel = ref(0);
const item = computed(() => props.a.items[sel.value]);
</script>

<template>
  <section class="mcl-sec" :aria-labelledby="`${uid}-ask`">
    <header class="mcl-head is-center">
      <h2 :id="`${uid}-ask`" class="mcl-h2 mcl-fade">{{ a.title }}</h2>
      <p class="mcl-lead">{{ a.lead }}</p>
    </header>
    <div class="tabs">
      <button v-for="(it, i) in a.items" :key="i" type="button" :aria-pressed="i === sel" @click="sel = i">{{ it.tab }}</button>
    </div>
    <div class="mcl-panel box" aria-live="polite">
      <p class="q">“{{ item.ask }}”</p>
      <ul>
        <li v-for="o in item.out" :key="o">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>{{ o }}
        </li>
      </ul>
    </div>
    <p class="iter">
      {{ a.iterate }}
      <template v-for="(it, i) in a.iterations" :key="i">“{{ it }}”{{ i < a.iterations.length - 1 ? ", " : "." }}</template>
    </p>
  </section>
</template>

<style scoped>
.tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 44px;
}
.tabs button {
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  font-size: 15px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}
.tabs button:hover {
  color: var(--vp-c-text-1);
}
.tabs button[aria-pressed="true"] {
  border-color: #4a4a4a;
  background: #1c1c1c;
  color: #fff;
}
.box {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 32px clamp(32px, 8vw, 112px);
  min-height: 360px;
  margin-top: 24px;
  padding: clamp(24px, 4vw, 56px);
}
.q {
  font-size: clamp(25px, 2.7vw, 38px);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.03em;
}
li {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 13px 0;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 18px;
  color: #d6d6d6;
}
li svg {
  flex: none;
  width: 18px;
  height: 18px;
  fill: none;
  stroke: #8d8d8d;
  stroke-width: 2;
}
.iter {
  max-width: 760px;
  margin: 26px auto 0;
  text-align: center;
  color: var(--vp-c-text-3);
}
@media (max-width: 899px) {
  .box {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
