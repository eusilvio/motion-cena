<script setup lang="ts">
/** Twelve effects of the dictionary playing at once; each tile says how to ask for it. */
import { computed, ref } from "vue";
import { withBase } from "vitepress";
import type { LandingCopy } from "./i18n";
import { familiesEn, familiesPt } from "../explorer/i18n";
import { data } from "../../../data/effects-summary.data";

const props = defineProps<{ e: LandingCopy["effects"]; pt: boolean; decimal: string; link: string; uid: string }>();
const fill = (s: string) =>
  s
    .replace("{total}", String(data.total))
    .replace("{curated}", String(data.curated))
    .replace("{families}", String(data.families.length));
const names = computed(() => (props.pt ? familiesPt : familiesEn));
const sel = ref(data.wall[0].id);
const secs = (d: number | null) => (d === null ? "" : `${String(d).replace(".", props.decimal)} s`);
</script>

<template>
  <section class="mcl-sec" :aria-labelledby="`${uid}-fx`">
    <header class="mcl-head is-center">
      <h2 :id="`${uid}-fx`" class="mcl-h2 mcl-fade">{{ fill(e.title) }}</h2>
      <p class="mcl-lead">{{ fill(e.lead) }}</p>
    </header>

    <div class="mcl-panel wall">
      <div class="grid">
        <button v-for="f in data.wall" :key="f.id" type="button" class="tile" :aria-pressed="sel === f.id" @click="sel = f.id">
          <span class="show" aria-hidden="true">
            <b v-if="f.id === 'slam'" class="a-slam">{{ e.samples.slam }}</b>
            <b v-else-if="f.id === 'typewriter'" class="a-type">{{ e.samples.type }}</b>
            <b v-else-if="f.id === 'highlight'" class="a-mark"><i /><span>{{ e.samples.mark }}</span></b>
            <b v-else-if="f.id === 'stagger'" class="a-stag">
              <i v-for="(c, k) in e.samples.stagger" :key="k" :style="{ animationDelay: `${k * 0.08}s` }">{{ c === " " ? "\u00a0" : c }}</i>
            </b>
            <b v-else-if="f.id === 'glitch'" class="a-glitch">{{ e.samples.glitch }}</b>
            <i v-else-if="f.id === 'squash-stretch'" class="dot a-squash" />
            <svg v-else-if="f.id === 'draw-on'" viewBox="0 0 130 90"><path class="a-draw" d="M8 70 C30 6 50 6 58 44 S92 88 122 16" pathLength="1" /></svg>
            <i v-else-if="f.id === 'morph'" class="dot a-morph" />
            <span v-else-if="f.id === 'bar-grow'" class="a-bars">
              <i v-for="(h, k) in [34, 52, 70, 100]" :key="k" :style="{ height: `${h}%`, animationDelay: `${k * 0.08}s` }" />
            </span>
            <b v-else-if="f.id === 'iris'" class="fill a-iris">{{ e.samples.iris }}</b>
            <span v-else-if="f.id === 'whip-pan'" class="a-whip"><b>{{ e.samples.before }}</b><b class="fill">{{ e.samples.after }}</b></span>
            <b v-else-if="f.id === 'blur-in'" class="a-blur">{{ e.samples.blur }}</b>
          </span>
          <span class="cap">{{ f.nome }}<small>{{ secs(f.dur) }}</small></span>
        </button>
      </div>
      <div class="ask">
        <p aria-live="polite">“{{ e.asks[sel] }}”</p>
        <a class="mcl-btn is-big" :href="withBase(link)">{{ e.link }}</a>
      </div>
    </div>

    <ul class="fams">
      <li v-for="f in data.families" :key="f.id"><span>{{ names[f.id] }}</span><b>{{ f.count }}</b></li>
    </ul>
  </section>
</template>

<style scoped>
.wall {
  margin-top: 52px;
  overflow: hidden;
}
.grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1px;
  background: #1e1e1e;
}
.tile {
  background: #070707;
  text-align: left;
}
.tile[aria-pressed="true"] {
  background: #161616;
}
.tile:focus-visible {
  outline-offset: -2px;
}
.show {
  display: grid;
  place-items: center;
  height: 170px;
  overflow: hidden;
  font: 400 44px/1 var(--mc-font-display);
}
.show b {
  font-weight: 400;
  white-space: nowrap;
}
.show i {
  font-style: normal;
}
.show svg {
  width: 120px;
  fill: none;
  stroke: #f4f4f2;
  stroke-width: 5;
  stroke-linecap: round;
}
.cap {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0 10px;
  padding: 0 16px 16px;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
}
.cap small {
  font: 13px/1.5 var(--mc-font-mono);
  color: var(--vp-c-text-3);
}
.ask {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 30px;
  padding: 24px clamp(20px, 2.6vw, 34px);
  border-top: 1px solid var(--vp-c-divider);
}
.ask p {
  flex: 1 1 320px;
  font-size: clamp(18px, 1.7vw, 22px);
  line-height: 1.35;
  letter-spacing: -0.015em;
}
.fams {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
  gap: 0 40px;
  margin-top: 40px;
}
.fams li {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #1a1a1a;
  font-size: 15px;
  color: var(--vp-c-text-2);
}
.fams b {
  font-weight: 400;
  color: var(--vp-c-text-1);
}

/* the effects, as loops: the entrance takes the first part and the rest is the hold */
.fill {
  display: grid;
  place-items: center;
  width: 100%;
  height: 170px;
  background: #f4f4f2;
  color: #000;
}
.dot {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #f4f4f2;
}
.a-slam {
  animation: slam 2.8s cubic-bezier(0.1, 0.9, 0.2, 1) infinite;
}
.show .a-type {
  width: 9ch;
  overflow: hidden;
  border-right: 2px solid var(--mc-tungsten);
  font: 500 22px/1.3 var(--mc-font-mono);
  animation: type 3.4s steps(9) infinite;
}
.a-mark {
  position: relative;
  padding: 4px 10px;
}
.a-mark i {
  position: absolute;
  inset: 0;
  background: #4a4a4a;
  transform-origin: 0 50%;
  animation: mark 3.2s cubic-bezier(0.2, 0.8, 0.3, 1) infinite;
}
.a-mark span {
  position: relative;
}
.a-stag {
  display: flex;
  overflow: hidden;
}
.a-stag i {
  animation: stag 3.2s cubic-bezier(0.2, 0.9, 0.3, 1) infinite both;
}
.a-glitch {
  animation: glitch 2.6s steps(1) infinite;
}
.a-squash {
  animation: squash 1.1s cubic-bezier(0.5, 0, 0.5, 1) infinite;
}
.a-draw {
  stroke-dasharray: 1;
  animation: draw 3.2s cubic-bezier(0.5, 0, 0.3, 1) infinite;
}
.a-morph {
  animation: morph 3s cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
.a-bars {
  display: flex;
  align-items: flex-end;
  gap: 7px;
  height: 90px;
}
.a-bars i {
  width: 16px;
  background: #8a8a8a;
  transform-origin: 50% 100%;
  animation: grow 3.2s cubic-bezier(0.2, 0.8, 0.2, 1) infinite both;
}
.a-bars i:last-child {
  background: #f4f4f2;
}
.a-iris {
  animation: iris 3.4s cubic-bezier(0.6, 0, 0.2, 1) infinite;
}
.a-whip {
  justify-self: start;
  display: grid;
  grid-template-columns: 1fr 1fr;
  place-items: center;
  width: 200%;
  height: 170px;
  animation: whip 3.6s cubic-bezier(0.8, 0, 0.2, 1) infinite;
}
.a-blur {
  animation: blur 3s ease-out infinite;
}
@keyframes slam {
  0% { transform: scale(2.6); opacity: 0; }
  8%, 86% { transform: none; opacity: 1; }
  94%, 100% { transform: none; opacity: 0; }
}
@keyframes type {
  0%, 100% { width: 0; }
  36%, 90% { width: 9ch; }
}
@keyframes mark {
  0%, 8%, 100% { transform: scaleX(0); }
  24%, 90% { transform: none; }
}
@keyframes stag {
  0% { transform: translateY(130%); }
  14%, 86% { transform: none; }
  100% { transform: translateY(-130%); }
}
@keyframes glitch {
  0%, 30%, 46%, 100% { transform: none; text-shadow: none; }
  32% { transform: translate(-7px, 2px); text-shadow: 6px 0 #e5484d, -6px 0 #2f7de1; }
  36% { transform: translate(6px, -3px) skewX(-14deg); text-shadow: -8px 0 #e5484d, 5px 0 #2f7de1; }
  41% { transform: translate(-3px, 3px); text-shadow: 4px 0 #e5484d; }
}
@keyframes squash {
  0%, 100% { transform: translateY(-34px) scale(0.94, 1.08); }
  46% { transform: translateY(24px) scale(0.94, 1.08); }
  52% { transform: translateY(30px) scale(1.34, 0.66); }
  60% { transform: translateY(20px) scale(0.95, 1.06); }
}
@keyframes draw {
  0% { stroke-dashoffset: 1; }
  40%, 88% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: -1; }
}
@keyframes morph {
  0%, 30%, 100% { border-radius: 50%; transform: none; }
  50%, 80% { border-radius: 6px; transform: rotate(90deg) scale(1.15); }
}
@keyframes grow {
  0%, 100% { transform: scaleY(0); }
  30%, 88% { transform: none; }
}
@keyframes iris {
  0%, 100% { clip-path: circle(0% at 50% 50%); }
  26%, 82% { clip-path: circle(75% at 50% 50%); }
}
@keyframes whip {
  0%, 40%, 100% { transform: none; filter: none; }
  46%, 96% { filter: blur(6px); }
  52%, 92% { transform: translateX(-50%); filter: none; }
}
@keyframes blur {
  0%, 100% { filter: blur(18px); opacity: 0; }
  22%, 86% { filter: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .show * {
    animation: none !important;
  }
}
@media (max-width: 1099px) {
  .grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@media (max-width: 719px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
