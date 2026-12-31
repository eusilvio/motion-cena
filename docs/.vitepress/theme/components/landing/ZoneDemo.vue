<script setup lang="ts">
import { computed, ref } from "vue";
import { withBase } from "vitepress";
import type { LandingCopy } from "./i18n";
import { data } from "../../../data/platforms.data";

const props = defineProps<{ z: LandingCopy["zone"]; link: string; uid: string }>();
const P = data.video.find((v) => v.id === "vertical")!;
const p = (v: number, of: number) => (v / of) * 100;
const safe = { top: p(P.safe.top, P.height), bottom: p(P.safe.bottom, P.height), left: p(P.safe.left, P.width), right: p(P.safe.right, P.width) };
const CARD = 14; // height of the card, in % of the frame
const y = ref(34);
const over = computed(() => y.value < safe.top);
const under = computed(() => y.value + CARD > 100 - safe.bottom);
const bad = computed(() => over.value || under.value);
const note = computed(() => (over.value ? props.z.topNote : under.value ? props.z.bottomNote : props.z.passNote));
</script>

<template>
  <section class="mcl-sec zone" :class="{ 'is-bad': bad }" :aria-labelledby="`${uid}-zone`">
    <div class="phone" aria-hidden="true">
      <div class="free" :style="{ inset: `${safe.top}% ${safe.right}% ${safe.bottom}% ${safe.left}%` }" />
      <span class="edge" style="top: 5%">{{ z.top }} {{ P.safe.top }} px</span>
      <span class="edge" style="bottom: 22%">{{ z.bottom }} {{ P.safe.bottom }} px</span>
      <div class="btns"><i /><i /><i /></div>
      <div class="lines"><i /><i /></div>
      <div class="card" :style="{ top: `${y}%`, height: `${CARD}%` }">{{ z.card }}</div>
    </div>
    <div>
      <h2 :id="`${uid}-zone`" class="mcl-h2 mcl-fade">{{ z.title }}</h2>
      <p class="mcl-lead">{{ z.lead }}</p>
      <label :for="`${uid}-y`">{{ z.slider }}</label>
      <input :id="`${uid}-y`" v-model.number="y" class="mcl-range has-track" type="range" min="2" max="84" step="1" />
      <div class="verdict" aria-live="polite">
        <span>{{ bad ? z.fail : z.pass }}</span>
        <p>{{ note }}</p>
      </div>
      <a class="mcl-link" :href="withBase(link)">{{ z.link }}</a>
    </div>
  </section>
</template>

<style scoped>
.zone {
  --verdict: #5fd694;
  --verdict-bg: #0f2e1c;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 56px;
}
.is-bad {
  --verdict: #ff9a9c;
  --verdict-bg: #3a1214;
}
.phone {
  position: relative;
  justify-self: center;
  width: min(100%, 320px);
  aspect-ratio: 9 / 16;
  overflow: hidden;
  border: 1px solid #333;
  border-radius: 28px;
  background: repeating-linear-gradient(135deg, #301416 0 6px, #1a0c0d 6px 12px);
}
.free {
  position: absolute;
  border: 1px solid #5c2a2d;
  background: #0a0a0a;
}
.edge {
  position: absolute;
  left: 20px;
  padding: 1px 8px;
  border-radius: 6px;
  background: #0a0a0a;
  font-size: 14px;
}
.btns,
.lines {
  position: absolute;
  display: grid;
}
.btns {
  right: 13px;
  bottom: 9%;
  gap: 13px;
}
.btns i {
  width: 30px;
  height: 30px;
  border: 1.5px solid #ccc;
  border-radius: 50%;
}
.lines {
  left: 20px;
  bottom: 6%;
  gap: 8px;
}
.lines i {
  width: 136px;
  height: 6px;
  border-radius: 4px;
  background: #ccc;
}
.lines i + i {
  width: 88px;
}
.card {
  position: absolute;
  left: 8%;
  width: 72%;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #f4f4f2;
  color: #0a0a0a;
  box-shadow: 0 0 0 2px var(--verdict);
  font: 400 44px/1 var(--mc-font-display);
}
label {
  display: block;
  margin-top: 38px;
  font-weight: 500;
}
input {
  width: 100%;
  max-width: 420px;
  height: 44px;
  margin-top: 4px;
}
.verdict {
  min-height: 84px;
  margin-top: 14px;
}
.verdict span {
  display: inline-block;
  padding: 4px 13px;
  border-radius: 9px;
  background: var(--verdict-bg);
  color: var(--verdict);
  font-size: 15px;
  font-weight: 600;
}
.verdict p {
  margin-top: 10px;
  color: var(--vp-c-text-2);
}
@media (max-width: 899px) {
  .zone {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
