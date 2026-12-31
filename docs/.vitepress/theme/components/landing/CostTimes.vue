<script setup lang="ts">
import { withBase } from "vitepress";
import type { LandingCopy } from "./i18n";

const props = defineProps<{ c: LandingCopy["cost"]; link: string; uid: string }>();
const longest = Math.max(...props.c.rows.map((r) => r.total));
</script>

<template>
  <section class="mcl-sec" :aria-labelledby="`${uid}-cost`">
    <header class="mcl-head">
      <h2 :id="`${uid}-cost`" class="mcl-h2 mcl-fade">{{ c.title }}</h2>
      <p class="mcl-lead">{{ c.lead }}</p>
    </header>
    <div class="rows">
      <article v-for="(r, i) in c.rows" :key="i">
        <div class="top">
          <div>
            <h3>{{ r.piece }}</h3>
            <p>{{ r.voice }}</p>
          </div>
          <div class="usd">{{ r.cost }}</div>
        </div>
        <div class="bar" :style="{ width: `${(r.total / longest) * 100}%` }" aria-hidden="true">
          <i :style="{ flexGrow: r.first }" /><i :style="{ flexGrow: r.total - r.first }" />
        </div>
        <ul>
          <li class="first">{{ r.firstLabel }} {{ c.legendFirst }}</li>
          <li>{{ c.colTime }}: {{ r.totalLabel }}</li>
          <li>{{ r.costFirst }}</li>
          <li>{{ r.tokens }} tokens</li>
          <li>render: {{ r.render }}</li>
        </ul>
      </article>
    </div>
    <div class="foot">
      <p>{{ c.colCost }}. {{ c.notes }}</p>
      <p>{{ c.tip }}</p>
      <a class="mcl-link" :href="withBase(link)">{{ c.link }}</a>
    </div>
  </section>
</template>

<style scoped>
.rows {
  margin-top: 48px;
}
article {
  padding: 30px 0 34px;
  border-top: 1px solid var(--vp-c-divider);
}
.top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px 30px;
}
.top > div:first-child {
  flex: 1 1 320px;
  max-width: 620px;
}
h3 {
  font-size: 20px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.015em;
}
.top p {
  margin-top: 4px;
  font-size: 15px;
  color: var(--vp-c-text-3);
}
.usd {
  font-size: clamp(32px, 3.4vw, 46px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.045em;
}
.bar {
  display: flex;
  gap: 3px;
  height: 8px;
  margin-top: 24px;
}
.bar i {
  flex: 0 1 0;
  border-radius: 4px;
  background: #f4f4f2;
}
.bar i + i {
  background: #555;
}
ul {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 28px;
  margin-top: 14px;
  font-size: 15px;
  color: var(--vp-c-text-3);
}
.first {
  color: var(--vp-c-text-1);
}
.foot {
  display: grid;
  gap: 12px;
  max-width: 780px;
  padding-top: 26px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 15px;
  color: var(--vp-c-text-3);
}
.foot a {
  justify-self: start;
}
</style>
