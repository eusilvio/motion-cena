/**
 * The landing's one clock: the vertical video at the top and the timeline below it read the same
 * time, always quantized to a frame. Every style is computed from that time, so seeking to an
 * instant in any order gives the same frame, as in the render.
 */
import { computed, onBeforeUnmount, onMounted, ref, type Ref } from "vue";
import type { DemoCopy } from "./i18n";

export const FPS = 30;
export const DURATION = 9;
export const LAST_FRAME = DURATION * FPS - 1;
/** shown before the script runs and to whoever asked for less motion: everything has settled */
const SETTLED = 246;

/** when each emphasis fires; both locales put the matching word on the same instant */
export const EMPHASES = [
  { t: 0.2, label: "slam" },
  { t: 1.54, label: "stagger" },
  { t: 3.14, label: "overshoot" },
  { t: 4.54, label: "bar grow" },
  { t: 6.35, label: "count-up + punch zoom" },
];
export const SCENES = [
  { start: 0, end: 2.9 },
  { start: 2.9, end: 5.9 },
  { start: 5.9, end: DURATION },
];
export const BARS = 20;

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const progress = (t: number, at: number, dur: number) => clamp((t - at) / dur);
const out = (x: number) => 1 - (1 - x) ** 4;
const back = (x: number) => (x <= 0 ? 0 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2);
const p2 = (n: number) => String(n).padStart(2, "0");
const timecode = (f: number) => `00:00:${p2(Math.floor(f / FPS))}:${p2(f % FPS)}`;

export function useDemo(copy: Ref<DemoCopy>) {
  const frame = ref(SETTLED);
  const playing = ref(false);
  /** the hero and the timeline; the clock rests while neither is on screen */
  const watched: Element[] = [];
  const visible = new Set<Element>();
  let raf = 0;
  let last = 0;
  let clock = 0;
  let io: IntersectionObserver | null = null;
  let reduced: MediaQueryList | null = null;

  const time = computed(() => frame.value / FPS);
  const money = (v: number) => copy.value.currency + String(v).replace(/(\d)(\d{3})$/, `$1${copy.value.thousands}$2`);

  const wordIndex = computed(() => {
    let i = 0;
    copy.value.words.forEach((w, k) => {
      if (time.value >= w.s) i = k;
    });
    return i;
  });
  const word = computed(() => copy.value.words[wordIndex.value]);
  const speaking = computed(() => time.value >= word.value.s && time.value < word.value.e + 0.1);
  const effect = computed(() => {
    const on = EMPHASES.filter((e) => time.value >= e.t && time.value < e.t + 1.1);
    return on.length ? on[on.length - 1].label : "–";
  });

  /** everything the vertical frame shows at this instant */
  const stage = computed(() => {
    const t = time.value;
    const slam = out(progress(t, 0.2, 0.22));
    const punch = t < 6.35 ? 1 : t < 6.6 ? 1 + 0.12 * out(progress(t, 6.35, 0.25)) : 1.12 - 0.1 * progress(t, 6.6, 0.4);
    return {
      scene: SCENES.findIndex((s) => t >= s.start && t < s.end),
      slam: { transform: `scale(${2.4 - 1.4 * slam})`, opacity: progress(t, 0.2, 0.1) },
      rows: [1, 2, 3].map((m) => {
        const p = out(progress(t, 1.44 + m * 0.1, 0.25));
        return { m, style: { opacity: p, transform: `translateY(${(1 - p) * 60}%)` } };
      }),
      rise: { transform: `translateY(${(1 - out(progress(t, 2.9, 0.3))) * 14}%)` },
      rate: { transform: `scale(${back(progress(t, 3.14, 0.5))})` },
      perMonth: { opacity: progress(t, 3.7, 0.15) },
      bars: Array.from({ length: BARS }, (_, i) => ({
        height: `${((1.01 ** ((60 * i) / (BARS - 1)) / 1.817) * 100).toFixed(1)}%`,
        transform: `scaleY(${out(progress(t, 4.54 + i * 0.035, 0.4))})`,
      })),
      area: { transform: `translateY(${(1 - out(progress(t, 5.95, 1.3))) * 60}px)` },
      punch: { opacity: progress(t, 5.95, 0.1), transform: `scale(${punch})` },
      balance: money(Math.round(1000 + 817 * out(progress(t, 6.35, 0.9)))),
      flash: { opacity: t >= 6.35 ? 0.7 * (1 - progress(t, 6.35, 0.3)) : 0 },
    };
  });

  function seek(f: number) {
    frame.value = Math.max(0, Math.min(LAST_FRAME, Math.round(f)));
    clock = frame.value / FPS;
  }
  function tick(now: number) {
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    clock += dt;
    if (clock >= DURATION) clock = 0;
    frame.value = Math.min(LAST_FRAME, Math.floor(clock * FPS));
    raf = requestAnimationFrame(tick);
  }
  /** runs only when the visitor wants it playing and can see it */
  function sync() {
    cancelAnimationFrame(raf);
    last = 0;
    if (playing.value && visible.size) raf = requestAnimationFrame(tick);
  }
  function play() {
    playing.value = true;
    sync();
  }
  function pause() {
    playing.value = false;
    sync();
  }
  const toggle = () => (playing.value ? pause() : play());
  function scrub(f: number) {
    pause();
    seek(f);
  }
  /** land on the last frame of a word */
  const jumpTo = (i: number) => scrub(copy.value.words[i].e * FPS);

  const onReduced = () => {
    if (reduced?.matches) scrub(SETTLED);
  };
  const watch = (el: Element | null | undefined) => {
    if (el) watched.push(el);
  };

  onMounted(() => {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.addEventListener("change", onReduced);
    io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      sync();
    });
    watched.forEach((el) => io!.observe(el));
    if (!reduced.matches) {
      seek(0);
      play();
    }
  });
  onBeforeUnmount(() => {
    cancelAnimationFrame(raf);
    io?.disconnect();
    reduced?.removeEventListener("change", onReduced);
  });

  return { frame, playing, stage, word, wordIndex, speaking, effect, timecode: computed(() => timecode(frame.value)), money, toggle, scrub, jumpTo, watch };
}
export type Demo = ReturnType<typeof useDemo>;
