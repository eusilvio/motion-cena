<script setup lang="ts">
import { onMounted, ref } from "vue";
import type { DemoCopy } from "./i18n";
import { DURATION, EMPHASES, FPS, LAST_FRAME, SCENES, type Demo } from "./useDemo";
import { barsPath, envelope } from "./waveform";

const props = defineProps<{ d: DemoCopy; decimal: string; demo: Demo; uid: string }>();
const { frame, playing, word, wordIndex, speaking, effect, timecode } = props.demo;
const el = ref<HTMLElement>();
onMounted(() => props.demo.watch(el.value));

const pct = (t: number) => `${((t / DURATION) * 100).toFixed(3)}%`;
const box = (a: number, b: number) => ({ left: pct(a), width: pct(b - a) });
const env = envelope(props.d.words, DURATION);
const wave = barsPath(env);
const onScrub = (e: Event) => props.demo.scrub(Number((e.target as HTMLInputElement).value));
</script>

<template>
  <section ref="el" class="mcl-sec" :aria-labelledby="`${uid}-demo`">
    <header class="mcl-head is-center">
      <h2 :id="`${uid}-demo`" class="mcl-h2 mcl-fade">{{ d.title }}</h2>
      <p class="mcl-lead">{{ d.lead }}</p>
    </header>

    <div class="mcl-panel suite" role="group" :aria-label="d.suiteLabel">
      <div class="now">
        <div class="word">{{ word.w }}</div>
        <div class="facts">
          <span>{{ d.start }} <b>{{ word.s.toFixed(2).replace(".", decimal) }} s</b></span>
          <span>{{ d.frame }} <b>{{ frame }}</b></span>
          <span>{{ d.effect }} <b>{{ effect }}</b></span>
        </div>
      </div>

      <div class="scroll">
        <div class="lanes">
          <div class="ruler" />
          <div class="voice" role="group" :aria-label="d.wordsLabel">
            <button
              v-for="(w, i) in d.words"
              :key="i"
              type="button"
              :class="{ 'is-on': i === wordIndex && speaking }"
              :style="box(w.s, w.e)"
              :aria-label="`${w.w} ${w.s.toFixed(2).replace('.', decimal)} s`"
              @click="demo.jumpTo(i)"
            >
              {{ w.w }}
            </button>
            <svg :viewBox="`0 0 ${env.length} 100`" preserveAspectRatio="none" aria-hidden="true"><path :d="wave" /></svg>
          </div>
          <div class="scenes">
            <span v-for="(s, i) in SCENES" :key="i" :style="box(s.start, s.end - 0.02)">{{ d.scenes[i] }}</span>
          </div>
          <div class="marks">
            <span v-for="m in EMPHASES" :key="m.label" :style="{ left: pct(m.t) }">{{ m.label }}</span>
          </div>
          <div class="playhead" :style="{ left: pct(frame / FPS) }" aria-hidden="true" />
          <input
            class="mcl-range"
            type="range"
            min="0"
            :max="LAST_FRAME"
            step="1"
            :value="frame"
            :aria-label="d.playhead"
            :aria-valuetext="timecode"
            @input="onScrub"
          />
        </div>
      </div>

      <div class="transport">
        <button type="button" class="mcl-btn" @click="demo.toggle()">{{ playing ? d.pause : d.play }}</button>
        <span class="tc">{{ timecode }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.suite {
  margin-top: 56px;
  overflow: hidden;
}
.now {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px 40px;
  padding: clamp(20px, 2.6vw, 36px);
}
.word {
  min-width: 5ch;
  font-size: clamp(44px, 6vw, 84px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.05em;
}
.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  font: 14px/1.5 var(--mc-font-mono);
  color: var(--vp-c-text-3);
}
.facts b {
  font-weight: 500;
  color: var(--vp-c-text-1);
}
.scroll {
  overflow-x: auto;
  border-top: 1px solid var(--vp-c-divider);
}
.lanes {
  position: relative;
  display: grid;
  grid-template-rows: 32px 66px 36px 38px;
  min-width: 780px;
  margin: 0 24px;
  font-size: 13px;
  color: var(--vp-c-text-3);
}
.ruler {
  background: linear-gradient(90deg, #444 1px, transparent 1px) 0 0 / 11.1111% 100%;
}
.voice,
.scenes,
.marks {
  position: relative;
}
.voice button {
  position: absolute;
  top: 5px;
  bottom: 5px;
  padding: 4px 5px;
  overflow: hidden;
  border: 1px solid #2c2c2c;
  border-radius: 6px;
  background: #121212;
  color: #d6d6d6;
  font-size: 13px;
  line-height: 1.2;
  text-align: left;
  white-space: nowrap;
  display: flex;
  align-items: flex-start;
}
.voice button.is-on {
  background: #f4f4f2;
  color: #000;
}
.voice svg {
  position: absolute;
  left: 0;
  bottom: 9px;
  width: 100%;
  height: 26px;
  fill: #7a7a7a;
  pointer-events: none;
}
.scenes span {
  position: absolute;
  top: 4px;
  bottom: 4px;
  padding: 4px 10px;
  overflow: hidden;
  border: 1px solid #2c2c2c;
  border-radius: 6px;
  background: #0a0a0a;
  color: #d6d6d6;
  line-height: 18px;
  white-space: nowrap;
}
.marks span {
  position: absolute;
  top: 6px;
  padding-left: 8px;
  border-left: 1px solid #888;
  line-height: 20px;
  white-space: nowrap;
}
.playhead {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--mc-tungsten);
  pointer-events: none;
}
.lanes input {
  position: absolute;
  top: 0;
  left: -6px;
  width: calc(100% + 12px);
  height: 32px;
}
.transport {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 14px 24px;
  border-top: 1px solid var(--vp-c-divider);
}
.transport .mcl-btn {
  min-width: 112px;
}
.tc {
  font: 15px/1 var(--mc-font-mono);
  color: var(--mc-tungsten);
}
</style>
