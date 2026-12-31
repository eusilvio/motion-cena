<script setup lang="ts">
/** A dark room: a projector's beam lights the vertical video, and takes the color of its scene. */
import { onMounted, ref } from "vue";
import { withBase } from "vitepress";
import type { DemoCopy, LandingCopy } from "./i18n";
import type { Demo } from "./useDemo";
import CopyButton from "./CopyButton.vue";

const props = defineProps<{ hero: LandingCopy["hero"]; d: DemoCopy; demo: Demo; guide: string; uid: string }>();
const { stage, word, money } = props.demo;
const el = ref<HTMLElement>();
// children mount before the page does, so the clock already knows them when it starts
onMounted(() => props.demo.watch(el.value));
</script>

<template>
  <section ref="el" class="hero" :class="{ 'is-green': stage.scene === 1 }">
    <svg class="beam" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient :id="`${uid}-beam`" x1="0.1" y1="0" x2="0.9" y2="0.75">
          <stop offset="0" stop-color="currentColor" stop-opacity="0.5" />
          <stop offset="0.45" stop-color="currentColor" stop-opacity="0.16" />
          <stop offset="1" stop-color="currentColor" stop-opacity="0.05" />
        </linearGradient>
        <radialGradient :id="`${uid}-floor`">
          <stop offset="0" stop-color="currentColor" stop-opacity="0.34" />
          <stop offset="1" stop-color="currentColor" stop-opacity="0" />
        </radialGradient>
        <filter :id="`${uid}-soft`" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16" /></filter>
      </defs>
      <g class="rays" :filter="`url(#${uid}-soft)`" :fill="`url(#${uid}-beam)`">
        <path d="M470 -60 L500 -60 L1290 170 L1290 720 L905 700 Z" />
        <path d="M480 -60 L488 -60 L1190 330 L1080 520 Z" opacity="0.6" />
      </g>
      <ellipse cx="1085" cy="800" rx="470" ry="70" :fill="`url(#${uid}-floor)`" />
    </svg>

    <div class="in">
      <div>
        <h1 class="mcl-title mcl-fade">{{ hero.title }}</h1>
        <p class="lead">{{ hero.lead }}</p>
        <div class="actions">
          <a class="mcl-btn is-big" :href="withBase(guide)">{{ hero.guide }}</a>
          <CopyButton :text="hero.clone" :label="hero.cloneButton" :done="hero.copied" variant="ghost" />
        </div>
      </div>

      <div class="screen" role="img" :aria-label="hero.srStage">
        <div class="stage" aria-hidden="true">
          <div v-show="stage.scene === 0" class="scene s1">
            <div class="amount" :style="stage.slam">{{ money(1000) }}</div>
            <div class="rows">
              <div v-for="r in stage.rows" :key="r.m" :style="r.style"><span>{{ d.month }} {{ r.m }}</span><span>{{ money(1000) }}</span></div>
            </div>
          </div>
          <div v-show="stage.scene === 1" class="scene s2" :style="stage.rise">
            <div class="rate" :style="stage.rate">{{ d.rate }}</div>
            <div class="per" :style="stage.perMonth">{{ d.perMonth }}</div>
            <div class="bars"><i v-for="(b, i) in stage.bars" :key="i" :style="b" /></div>
          </div>
          <div v-show="stage.scene === 2" class="scene s3">
            <svg viewBox="0 0 100 178" preserveAspectRatio="none"><path :style="stage.area" d="M0 128 C40 118 72 98 100 66 L100 240 L0 240 Z" /></svg>
            <div class="punch" :style="stage.punch">
              <div class="per">{{ d.becomes }}</div>
              <div class="amount">{{ stage.balance }}</div>
              <div class="after">{{ d.after }}</div>
            </div>
          </div>
          <div class="flash" :style="stage.flash" />
          <div class="cap"><span>{{ word.w }}</span></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: 0 var(--mcl-gutter);
}
.beam {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: #f4f1ea;
}
.is-green .beam {
  color: #4fc48a;
}
.in {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: 40px 56px;
  max-width: var(--mcl-width);
  min-height: 820px;
  margin: 0 auto;
  padding: 64px 0;
}
.lead {
  max-width: 500px;
  margin-top: 22px;
  font-size: 19px;
  color: #b0b0b0;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 26px;
  margin-top: 34px;
}
.screen {
  display: flex;
  justify-content: center;
  perspective: 1500px;
}

/* the video: sizes in cqw, so the frame scales as one picture */
.stage {
  position: relative;
  width: min(330px, 78vw);
  aspect-ratio: 9 / 16;
  overflow: hidden;
  container-type: inline-size;
  border-radius: 20px;
  background: #f4f1ea;
  color: #1b1d21;
  font-family: var(--mc-font-display);
  transform: rotateY(-15deg) rotateX(3deg);
}
.scene {
  position: absolute;
  inset: 0;
}
.s1 {
  padding: 30cqw 18cqw 0 8cqw;
}
.s2 {
  padding: 26cqw 18cqw 0 8cqw;
  background: #1f7a4d;
  color: #f4f1ea;
}
.amount {
  font-size: 22cqw;
  line-height: 1.05;
  white-space: nowrap;
  transform-origin: 0 50%;
}
.rows {
  margin-top: 7cqw;
  font: 500 5cqw / 1 var(--mc-font-mono);
}
.rows div {
  display: flex;
  justify-content: space-between;
  padding: 3.4cqw 0;
  border-top: 1px solid #c9c3b6;
}
.rate {
  font-size: 36cqw;
  line-height: 0.95;
  transform-origin: 0 100%;
}
.per {
  font-size: 13cqw;
  line-height: 1.1;
}
.bars {
  position: absolute;
  left: 8cqw;
  right: 18cqw;
  bottom: 46%;
  height: 24cqw;
  display: flex;
  align-items: flex-end;
  gap: 1.1cqw;
}
.bars i {
  flex: 1;
  background: #f4f1ea;
  transform-origin: 50% 100%;
}
.s3 svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.s3 path {
  fill: #1f7a4d;
}
.punch {
  position: absolute;
  left: 8cqw;
  top: 32cqw;
  transform-origin: 0 50%;
}
.punch .amount {
  color: #1f7a4d;
  font-variant-numeric: tabular-nums;
}
.after {
  font: 500 5cqw / 1.4 var(--mc-font-mono);
}
.flash {
  position: absolute;
  inset: 0;
  background: #fff;
}
.cap {
  position: absolute;
  left: 8cqw;
  right: 18cqw;
  bottom: 37%;
  text-align: center;
}
.cap span {
  display: inline-block;
  padding: 2.6cqw 4cqw;
  border-radius: 2cqw;
  background: #0a0a0a;
  color: #fff;
  font: 700 7.4cqw / 1 var(--mc-font-body);
}

@media (max-width: 899px) {
  .in {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
  }
  .rays {
    display: none;
  }
}
</style>
