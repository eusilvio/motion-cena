<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { withBase } from "vitepress";
import { COPY, REPO_URL, type Locale } from "./landing/i18n";
import { useDemo } from "./landing/useDemo";
import { exampleVideos, examplesNote } from "../lib/examples";
import ProjectorHero from "./landing/ProjectorHero.vue";
import VoiceTimeline from "./landing/VoiceTimeline.vue";
import AskPanel from "./landing/AskPanel.vue";
import PipelineSteps from "./landing/PipelineSteps.vue";
import EffectsWall from "./landing/EffectsWall.vue";
import ZoneDemo from "./landing/ZoneDemo.vue";
import CostTimes from "./landing/CostTimes.vue";
import CopyButton from "./landing/CopyButton.vue";
import BrandMark from "./agents/BrandMark.vue";
import { agentLogo } from "./agents/agents";
import "./landing/landing.css";

const props = defineProps<{ locale?: Locale }>();
const loc = computed<Locale>(() => (props.locale === "en" ? "en" : "pt"));
const c = computed(() => COPY[loc.value]);
const uid = computed(() => `mcl-${loc.value}`);
const videos = computed(() => exampleVideos(loc.value === "pt"));
const demo = useDemo(computed(() => c.value.demo));

/** the page has a playhead too: a hairline under the nav that follows the scroll */
const read = ref(0);
const onScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  read.value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
};
onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
});
</script>

<template>
  <div class="mcl" :lang="c.lang">
    <div class="read" :style="{ transform: `scaleX(${read})` }" aria-hidden="true" />

    <ProjectorHero :hero="c.hero" :d="c.demo" :demo="demo" :guide="c.links.guide" :uid="uid" />

    <div class="agents">
      <p>{{ c.hero.agents }}</p>
      <ul>
        <li v-for="n in c.agents.names" :key="n"><BrandMark :name="agentLogo(n)!" />{{ n }}</li>
      </ul>
      <a class="mcl-link" :href="withBase(c.links.agents)">{{ c.agents.link }}</a>
    </div>

    <VoiceTimeline :d="c.demo" :decimal="c.decimal" :demo="demo" :uid="uid" />

    <section class="mcl-sec films" :aria-labelledby="`${uid}-examples`">
      <div class="films-text">
        <h2 :id="`${uid}-examples`" class="mcl-h2 mcl-fade">{{ c.examples.title }}</h2>
        <p class="mcl-lead">{{ c.examples.lead }}</p>
        <a class="mcl-link" :href="withBase(c.links.examples)">{{ c.examples.link }}</a>
        <p class="films-note">{{ examplesNote(loc === "pt") }}</p>
      </div>
      <div class="films-pair">
        <figure v-for="v in videos" :key="v.src">
          <video :src="v.src" :poster="v.poster" :aria-label="v.title" controls preload="none" playsinline width="720" height="1280" />
          <figcaption><b>{{ v.title }}</b>{{ v.meta }}. {{ v.idea }}</figcaption>
        </figure>
      </div>
    </section>

    <AskPanel :a="c.ask" :uid="uid" />
    <PipelineSteps :p="c.pipeline" :uid="uid" />
    <EffectsWall :e="c.effects" :pt="loc === 'pt'" :decimal="c.decimal" :link="c.links.effects" :uid="uid" />
    <ZoneDemo :z="c.zone" :link="c.links.platforms" :uid="uid" />
    <CostTimes :c="c.cost" :link="c.links.cost" :uid="uid" />

    <section class="mcl-sec" :aria-labelledby="`${uid}-start`">
      <header class="mcl-head is-center">
        <h2 :id="`${uid}-start`" class="mcl-h2 mcl-fade">{{ c.start.title }}</h2>
        <p class="mcl-lead">{{ c.start.lead }}</p>
      </header>
      <div class="mcl-panel start">
        <ol>
          <li v-for="(s, i) in c.start.steps" :key="i">
            <div>
              <code><span v-for="l in s.lines" :key="l">{{ l }}</span></code>
              <p>{{ s.note || s.label }}</p>
            </div>
            <CopyButton :text="s.lines.join('\n')" :label="c.start.copy" :done="c.start.copied" :context="`${c.start.copyStep} ${i + 1}`" />
          </li>
        </ol>
        <div class="start-notes">
          <p><b>{{ c.start.keysTitle }}</b>{{ c.start.keys }}</p>
          <p><b>{{ c.start.windowsTitle }}</b>{{ c.start.windows }} <a class="mcl-link" :href="withBase(c.links.windows)">{{ c.start.windowsLink }}</a></p>
          <p><b>{{ c.start.firstTitle }}</b>“{{ c.start.first }}” <a class="mcl-link" :href="withBase(c.links.firstVideo)">{{ c.start.firstLink }}</a></p>
        </div>
      </div>
    </section>

    <section class="end" :aria-labelledby="`${uid}-cta`">
      <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <defs>
          <linearGradient :id="`${uid}-end`" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#f4f1ea" stop-opacity="0.34" />
            <stop offset="1" stop-color="#f4f1ea" stop-opacity="0" />
          </linearGradient>
          <filter :id="`${uid}-end-soft`" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22" /></filter>
        </defs>
        <path d="M700 -40 L740 -40 L1130 640 L310 640 Z" :fill="`url(#${uid}-end)`" :filter="`url(#${uid}-end-soft)`" />
      </svg>
      <div class="end-in">
        <h2 :id="`${uid}-cta`" class="mcl-title mcl-fade">{{ c.cta.title }}</h2>
        <p>{{ c.cta.body }}</p>
        <div class="end-actions">
          <a class="mcl-btn is-big" :href="REPO_URL">{{ c.cta.github }}</a>
          <a class="end-quiet" :href="withBase(c.links.contribute)">{{ c.cta.contribute }}</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.read {
  position: fixed;
  z-index: 31;
  top: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background: var(--mc-tungsten);
  transform-origin: 0 50%;
}
@media (min-width: 960px) {
  .read {
    top: calc(var(--vp-nav-height) - 1px);
  }
}

.agents {
  padding: 20px var(--mcl-gutter) var(--mcl-gap);
  text-align: center;
}
.agents p {
  color: var(--vp-c-text-3);
}
.agents ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px 38px;
  max-width: 1000px;
  margin: 28px auto 26px;
  font-weight: 500;
  color: #d6d6d6;
}
.agents li {
  display: flex;
  align-items: center;
  gap: 10px;
}
.agents .brand-mark {
  font-size: 22px;
  filter: grayscale(1) brightness(1.5);
}
.agents a {
  font-size: 15px;
}

.films {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 56px;
}
.films-text .mcl-link {
  display: inline-block;
  margin-top: 22px;
}
.films-note {
  max-width: 430px;
  margin-top: 40px;
  font-size: 14px;
  color: var(--vp-c-text-3);
}
.films-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(12px, 2vw, 24px);
}
.films figure + figure {
  margin-top: 56px;
}
.films video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 9 / 16;
  border-radius: 18px;
  background: #0a0a0a;
}
.films figcaption {
  margin-top: 16px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--vp-c-text-3);
}
.films b {
  display: block;
  font-size: 17px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.start {
  max-width: 1000px;
  margin: 48px auto 0;
  padding: 0 clamp(20px, 3vw, 40px);
}
.start li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
  padding: 24px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.start li > div {
  flex: 1 1 280px;
}
.start code {
  font: clamp(14px, 1.3vw, 17px) / 1.5 var(--mc-font-mono);
  overflow-wrap: anywhere;
}
.start code span {
  display: block;
}
.start li p {
  margin-top: 6px;
  font-size: 15px;
  color: var(--vp-c-text-3);
}
.start-notes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px 40px;
  padding: 28px 0 32px;
  font-size: 15px;
  color: var(--vp-c-text-2);
}
.start-notes b {
  display: block;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.end {
  position: relative;
  overflow: hidden;
  padding: clamp(110px, 14vw, 200px) var(--mcl-gutter);
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
}
.end svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.end-in {
  position: relative;
}
.end .mcl-title {
  font-size: clamp(60px, 10vw, 150px);
}
.end p {
  max-width: 540px;
  margin: 22px auto 0;
  font-size: 18px;
  color: #b0b0b0;
}
.end-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px 26px;
  margin-top: 36px;
}
.end-quiet {
  font-weight: 600;
  line-height: 50px;
  color: var(--vp-c-text-2);
}
.end-quiet:hover {
  color: var(--vp-c-text-1);
}

@media (max-width: 899px) {
  .films,
  .start-notes {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
