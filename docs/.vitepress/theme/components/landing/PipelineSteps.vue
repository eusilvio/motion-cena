<script setup lang="ts">
import { computed, ref } from "vue";
import type { LandingCopy, PipelineStep } from "./i18n";

const props = defineProps<{ p: LandingCopy["pipeline"]; uid: string }>();
const sel = ref(0);
const tabs = ref<HTMLButtonElement[]>([]);
const step = computed(() => props.p.steps[sel.value]);
/** first step of each phase shows the phase name above it */
const phaseStart = (i: number) => i === 0 || props.p.steps[i - 1].phase !== props.p.steps[i].phase;

function choose(i: number, focus = false) {
  sel.value = i;
  if (focus) {
    const el = tabs.value[i];
    el?.focus();
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}
function onKey(e: KeyboardEvent, i: number) {
  const n = props.p.steps.length;
  let k = -1;
  if (e.key === "ArrowDown" || e.key === "ArrowRight") k = (i + 1) % n;
  else if (e.key === "ArrowUp" || e.key === "ArrowLeft") k = (i - 1 + n) % n;
  else if (e.key === "Home") k = 0;
  else if (e.key === "End") k = n - 1;
  if (k < 0) return;
  e.preventDefault();
  choose(k, true);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const keys = (s: string) => s.replace(/("[^"\n]*")(\s*:)/g, '<span class="c-k">$1</span>$2');

/** a tiny, calm highlighter: prompts, output, JSON keys, comments, markdown headings */
function highlight(s: PipelineStep): string {
  let cont = false;
  return s.code
    .split("\n")
    .map((line) => {
      if (s.lang === "chat") {
        const m = line.match(/^(\S+)(\s+)(.*)$/);
        return m ? `<span class="c-who">${esc(m[1])}</span>${m[2]}${esc(m[3])}` : esc(line);
      }
      if (s.lang === "md") {
        if (/^#{1,3} /.test(line)) return `<span class="c-h">${esc(line)}</span>`;
        return esc(line).replace(/\*\*(.+?)\*\*/g, '<span class="c-h">$1</span>');
      }
      if (s.lang === "html") {
        if (/^\s*\/\//.test(line)) return `<span class="c-c">${esc(line)}</span>`;
        return keys(esc(line));
      }
      if (s.lang === "sh") {
        const isCmd = line.startsWith("$ ") || cont;
        cont = isCmd && line.trimEnd().endsWith("\\");
        if (line.startsWith("$ ")) return `<span class="c-p">$</span> ${esc(line.slice(2))}`;
        if (isCmd) return esc(line);
        const ok = line.match(/^(\s*)(OK|RESULT: PASS)(.*)$/);
        if (ok) return `${ok[1]}<span class="c-ok">${ok[2]}</span><span class="c-out">${esc(ok[3])}</span>`;
        if (/^\s*[[\]{}"]/.test(line)) return keys(esc(line));
        return `<span class="c-out">${esc(line)}</span>`;
      }
      return keys(esc(line));
    })
    .map((l, i) => `<span class="ln" aria-hidden="true">${i + 1}</span>${l}`)
    .join("\n");
}
const html = computed(() => highlight(step.value));
</script>

<template>
  <section class="mcl-sec" :aria-labelledby="`${uid}-pipe`">
    <header class="mcl-head">
      <h2 :id="`${uid}-pipe`" class="mcl-h2 mcl-fade">{{ p.title }}</h2>
      <p class="mcl-lead">{{ p.lead }}</p>
    </header>

    <div class="mcl-panel ide">
      <div class="steps" role="tablist" aria-orientation="vertical" :aria-label="p.listLabel">
        <button
          v-for="(s, i) in p.steps"
          :id="`${uid}-tab-${i}`"
          :key="i"
          ref="tabs"
          type="button"
          role="tab"
          :class="{ 'has-phase': phaseStart(i) }"
          :data-phase="phaseStart(i) ? p.phases[s.phase] : null"
          :aria-selected="i === sel"
          :aria-controls="`${uid}-panel`"
          :tabindex="i === sel ? 0 : -1"
          @click="choose(i)"
          @keydown="onKey($event, i)"
        >
          {{ s.name }}
        </button>
      </div>

      <div :id="`${uid}-panel`" class="viewer" role="tabpanel" :aria-labelledby="`${uid}-tab-${sel}`">
        <div class="about">
          <h3>{{ step.name }}</h3>
          <p>{{ step.note }}</p>
        </div>
        <div class="file">{{ step.file ?? p.noFile }}</div>
        <pre tabindex="0"><code v-html="html" /></pre>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ide {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  margin-top: 52px;
  overflow: hidden;
}
.steps {
  display: flex;
  flex-direction: column;
  padding: 18px 12px;
  border-right: 1px solid var(--vp-c-divider);
}
.steps button {
  position: relative;
  min-height: 36px;
  padding: 0 12px;
  border-radius: 9px;
  font-size: 15px;
  text-align: left;
  color: var(--vp-c-text-2);
}
.steps button:hover {
  color: var(--vp-c-text-1);
}
.steps .has-phase {
  margin-top: 40px;
}
.steps .has-phase:first-child {
  margin-top: 26px;
}
.steps .has-phase::before {
  content: attr(data-phase);
  position: absolute;
  left: 12px;
  bottom: calc(100% + 4px);
  font-size: 13px;
  color: var(--vp-c-text-3);
}
.steps [aria-selected="true"] {
  background: #1c1c1c;
  color: #fff;
}
.steps button:focus-visible,
pre:focus-visible {
  outline-offset: -2px;
}
.viewer {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.about,
.file {
  border-bottom: 1px solid var(--vp-c-divider);
}
.about {
  min-height: 146px;
  padding: clamp(20px, 2.6vw, 34px);
}
h3 {
  font-size: 26px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.025em;
}
.about p {
  max-width: 660px;
  margin-top: 8px;
  color: var(--vp-c-text-2);
}
.file {
  padding: 16px clamp(20px, 2.6vw, 34px);
  font: 13.5px/1.5 var(--mc-font-mono);
  color: var(--vp-c-text-3);
  overflow-wrap: anywhere;
}
pre {
  flex: 1;
  height: 0;
  min-height: 340px;
  overflow: auto;
  padding: 24px clamp(20px, 2.6vw, 34px);
  font: 14px/1.75 var(--mc-font-mono);
  color: #d0d0d0;
}
pre :deep(.ln) {
  display: inline-block;
  width: 38px;
  color: #6a6a6a;
  user-select: none;
}
@media (max-width: 899px) {
  .ide {
    grid-template-columns: minmax(0, 1fr);
  }
  /* a filmstrip of steps that scrolls sideways */
  .steps {
    flex-direction: row;
    gap: 4px;
    overflow-x: auto;
    border-right: 0;
    border-bottom: 1px solid var(--vp-c-divider);
  }
  .steps button,
  .steps .has-phase,
  .steps .has-phase:first-child {
    flex: none;
    min-height: 44px;
    margin: 0;
  }
  .steps .has-phase::before {
    display: none;
  }
  pre {
    flex: none;
    height: 340px;
    font-size: 13px;
  }
}
</style>
